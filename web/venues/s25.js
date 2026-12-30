// Qaem Magham Farahani St.  Daytime, with the shutters up, as in 724598.
export const venue = {
  name: 'Cafe Selin', fa: 'کافه سلین',
  photos: ['https://balad.ir/p/5nOWEo6I4LLCuF/gallery'], // 724598, 105322, review 50503, 818657, framed night view 1048410
  observed: 'Sanaei, Tehran: Balad کافی شاپ سلین on Qaem Magham, 25 m from the Celine pin. The fascia reads Selin / سلین and the menu Cafe Selin. Two storeys of bowed white grids, red spandrel with raised script and cup, five window boxes, far-right door, red tufted seating, dark pedestal tables and bar. The framed view shows lit stairs, shelving and upper plants.',
  estimated: 'Scaled from door and brick courses. Door widened and swung in; no extended awning (visible in 50503). Room depth, stair turn, counter equipment, upper room and roof behind the drape inferred; stairs scenic only.',
  width: 7.72, depth: 5.6, entry: 2.82, eye: [0.54, 6.62, 0.197], aim: [0.04, -0.22],
  solids: [
    [-3.78,-2.8,.08,2.8], [3.78,-2.8,.08,2.8], [0,-5.51,3.7,.09],
    [-.74,-.38,2.96,.38], [3.56,-.91,.14,.91], [-.72,-1,2.8,.31],
    [-3.39,-1.37,.31,.74], [-2.7,-1.43,.52,.36], [-1.22,-1.43,.52,.36],
    [-.21,-1.5,.23,.26], [.97,-1.43,.53,.36], [-1.49,-4.41,2.21,1],
    [.78,-4.77,.3,.6], [2.39,-4.75,1.31,.65], [3.07,-3.56,.63,.54], [-1.4,-3.19,.23,.23],
  ],
};

const red = 'plaster:#aa3e35', brick = 'brick:#a94633', cream = 'metal:#f3e7d0', stone = 'stone:#cfaf91';
const wine = 'fabric:#7f2421', dark = 'metal:#251d1a', brass = 'metal:#b88954';
const wood = 'wood:#713c28', coal = 'wood:#341e17', milk = '#fff0cc', lamp = 'glow:#ffdf9e';
const bow = x => -.34 - .23 * ((Math.abs(x) - 1.9) / 1.69) ** 2;

// Raised tapered strokes on the right bow. Coordinates in hundredths of the Selin word width.
function letters(b) {
  function pen(...path) {
    let last;
    for (let i = 0; i < path.length; ++i) {
      const [x,y,w] = path[i], p = path[i-1] || path[i], q = path[i+1] || path[i];
      const a = Math.atan2(q[1]-p[1],q[0]-p[0]);
      const point = (s,d) => {
        const u = .32 + .0125 * (x - s * w * Math.sin(a) / 2);
        return [u, 2.82 + .0125 * (y + s * w * Math.cos(a) / 2), bow(u)+d];
      };
      const next = [point(-1,.001),point(-1,.061),point(1,.061),point(1,.001)];
      if (last) for (let k=0;k<3;k++) b.quad(k===1 ? milk : 'metal:#79503d', last[k],next[k],next[k+1],last[k+1]);
      last = next;
    }
  }
  pen([0,8,.35],[1.5,5,2.8],[4,3,4],[7,2.7,4.1],[11,4,3.1],[16,8,2.4],[24,18,1.6],[31,27,1.8],
    [34,32,2.5],[34,34,2.4],[32,34.2,2],[29,31.5,2.8],[28,28,3],[29,24,2.6],[32.5,16,3.6],
    [33.3,11,4.8],[32,7,5.1],[29,4,4],[25,2,2.5],[21,1.6,2],[20,3,1.8],[21,5,2],[25,7.6,2.7],[29,8,3],[38,7,3]);
  pen([35,7,2],[41,7.5,2.6],[46,10.5,2.7],[49,14,2.4],[48,15.6,2.1],[45,15,2.4],[41,12.5,3.8],
    [38,8,4.6],[37,4,3.1],[38,2,2.2],[41,2,2],[46,4.4,2],[55,13,1.6],[68,27,3],[73,35,.6]);
  pen([73.5,35,.5],[69,32,4],[64,27,4.8],[57,17,4.3],[50,7,3.7],[49,3,2.5],[50,2,2],[53,3,2],[59,9,1.5],[67,17,1]);
  pen([67.6,17,.4],[65,14,4.4],[60,6,4.7],[59,3,3.5],[60,2,2],[64,4,2],[72,14,1.6],[76,17,.4]);
  pen([69.5,24,.4],[72,23,2.8],[75,22,.5]);
  pen([65,1.5,.4],[68,4,4.6],[74,15,4.6],[77,17,.5]);
  pen([73,12,2],[77,16,2],[81,17,3.4],[82,15,4.5],[77,6,4.9],[76,3.7,3.3],[78,3.6,2.8],[90,11,2],[91,11,2.5],[90,8,2.7],[94,10,1.5],[100,15,.3]);
  // Coffee cup, dark surface of the drink and rising steam.
  pen([144,8,2],[147,10.5,2],[150,10,2.5],[151,7,2.8],[150,4,2.1],[146,1,1.6],[143,1,2]);
  pen([128,5,.3],[129,4,8],[131,3.5,10],[135,3,12],[141,3.5,11],[145,5,9],[146,7,.4]);
  b.disc(dark,2.033,bow(2.033)+.063,2.908,.091,.012,.007,12);
  pen([135,6,2],[137,11,2],[141,15,1],[142,20,2.2],[145,24,1],[146,27,2.1],[151,30,.3]);
  // سلین
  pen([184,12,.5],[185,8,3.7],[188,6,5.1],[193,5,6.4],[198,5.5,6],[203,7,4.6],[213,13,2.4],
    [220,17,4],[224,16,4.2],[228,18,3],[233,18,4.3],[238,21,3],[241,21,3.9],[244,22.5,3.1],[247,22,3.4],[248.5,24,.4]);
  pen([230,34,.5],[228.6,30,3.5],[228.5,19,3.6],[225,16,.6]);
  for (const [x,y] of [[201,24],[221,7.5],[225,7.5]]) pen([x-2,y+1,.5],[x,y,4.4],[x+2,y-1,.5]);
}

export function draw(b,sign) {
  const box = b.box.bind(b), rod = b.rod.bind(b), disc = b.disc.bind(b);
  const sides = [-1,1];
  // Sweep a closed section along a bow. The glazing itself is a single skin.
  function arc(key,l,r,y,h,z,d=0) {
    const n = Math.ceil((r-l)*3.5);
    let prev;
    for(let i=0;i<=n;i++) {
      const x = l+(r-l)*i/n, f = bow(x)+z;
      const q = [[x,y,f],[x,y+h,f],[x,y+h,f-d],[x,y,f-d]];
      if (d && (!i || i===n)) b.quad(key,...q);
      if (i) for(let j=0;j<(d?4:1);j++) b.quad(key,prev[j],q[j],q[(j+1)%4],prev[(j+1)%4]);
      prev = q;
    }
  }
  function leaves(x,y,z,r,seed) {
    for (let i=0;i<13;i++) {
      const t=i*2.4+seed, c=Math.cos(t)*r, s=Math.sin(t)*r, h=r*(1.55-i*.105), w=.21;
      const tip=[x+c,y+h-r*.32,z+s], mid=[x+.45*c,y+h,z+.45*s];
      const key=['#426331','#596f37','#324f2d','#829044'][i%4];
      b.quad(key,[x,y,z],[mid[0]-w*s,mid[1],mid[2]+w*c],tip,[mid[0]+w*s,mid[1],mid[2]-w*c]);
    }
  }
  // Shell and cut-out at the top of the stair.
  box('tile:#312c28',0,-.12,-2.8,7.72,.12,5.6);
  box('stone:#e4cbb1',0,0,-5.51,7.72,5.24,.18);
  box('plaster:#ecd2af',0,5.12,-2.87,7.72,.2,5.46);
  box('plaster:#efcba1',0,2.59,-2.26,7.52,.15,3.3);
  box('plaster:#efd3b2',-1.64,2.59,-4.675,4.24,.15,1.53);
  box('plaster:#efcba1',1.525,2.59,-4.055,2.09,.15,.29);
  for (const s of sides) {
    box(brick,s*3.78,0,-2.768,.16,5.12,5.304);
    box(red,s*3.635,0,-.35,.13,5.17,.7);
    box(stone,s*3.779,0,-.058,.162,2.64,.116);
    box(red,s*3.78,2.64,-.058,.16,2.48,.116);
    const l=s<0?-3.59:.21, r=l+3.38, stop=s<0?r:2.19;
    arc(stone,l,stop,0,.115,.064,.23);
    arc(brick,l,stop,.115,.92,.035,.19);
    arc(stone,l,stop,1.035,.051,.056,.29);
    arc(red,l,r,2.55,.91,.01,.287);
    arc(red,l,r,5,.13,.01,.2);
    for (const [y,end,count] of [[1.065,stop,s<0?3:2],[3.46,r,3]]) {
      const h=y>3?1.54:1.482;
      arc('glass:#544846',l,end,y,h,-.055);
      for (let j=0;j<4;j++) arc(cream,l,end,y+j*h/3-.022,.049,-.016,.087);
      for (let j=0;j<=count;j++) {
        const x=l+(end-l)*j/count;
        box(cream,x,y-.02,bow(x)-.06,.051,h+.04,.105);
      }
    }
    box('metal:#c7b9a4',s*1.9,2.486,-.39,3.38,.092,.436);
    box('metal:#655346',s*1.93,2.48,-.247,3.38,.01,.058);
    box(dark,s*3.483,2.866,-.45,.128,.116,.17);
    box(milk,s*3.483,2.883,-.36,.091,.079,.016);
    // Narrow inward-facing crimson return panels.
    box(cream,s*3.56,.5,-.294,.037,1.5,.46);
    box('metal:#882328',s*3.535,.52,-.294,.025,1.46,.425);
    sign(s*3.515,1.59,-.294,.411,.5,'COFFEE','HOUSE','transparent',milk,-s*Math.PI/2);
    sign(s*3.515,1.205,-.294,.355,.17,'','SELIN','transparent',milk,-s*Math.PI/2);
    const p=(u,v)=>[s*3.514,.79+v,-.294+u];
    for (let j=0;j<12;j++) {
      const rim=t=>p(.126*Math.cos(t),.037*Math.sin(t));
      const cup=t=>p(.124*Math.cos(t),-.144*Math.sin(t));
      rod(milk,rim(j*Math.PI/6),rim((j+1)*Math.PI/6),.007,.007,4);
      rod(milk,cup(j*Math.PI/12),cup((j+1)*Math.PI/12),.007,.007,4);
    }
  }
  box(red,0,0,-.663,.45,5.12,.348);
  for (const x of [-.16,.16]) box('metal:#93362d',x,0,-.47,.026,2.54,.056);
  for(let i=0;i<4;i++) box(red,0,.47+i*.49,-.45,.215,.026,.07);
  box('#294062',0,2.31,-.457,.2,.17,.077);
  sign(0,2.398,-.411,.18,.122,'۴۶','','transparent',milk);
  box('#3980a9',-.04,2.641,-.474,.314,.103,.043);
  // Four lights and a solid red kick panel in the open door.
  box(red,3.506,.036,-1.144,.058,.486,1.197);
  box('glass:#785f50',3.506,.52,-1.144,.012,1.947,1.197);
  for(const z of [-1.743,-.545]) box(cream,3.506,.02,z,.095,2.47,.053);
  for(let i=0;i<=5;i++) box(cream,3.506,.022+i*.483,-1.144,.081,.05,1.2);
  box(dark,3.443,.976,-1.645,.061,.045,.179);
  box(stone,2.912,0,-.311,1.324,.014,.61);
  letters(b);

  // Jointed aluminium eyebrow, six inset lamps and the gathered grey roof screen.
  box('metal:#635957',0,5.109,-.25,7.72,.696,.95);
  const joints=[-3.86,-3.73,-2.27,-.79,0,.79,2.27,3.73,3.86];
  for(let i=1;i<joints.length;i++) {
    const a=joints[i-1], c=joints[i], x=(a+c)*.5;
    box('metal:#d4d4d0',x,5.106,.246,c-a-.012,.71,.064);
    if(i>1 && i<8) {
      disc(cream,x,.06,5.091,.118,.118,.022,14);
      disc(dark,x,.06,5.085,.095,.095,.012,14);
      disc(lamp,x,.06,5.081,.075,.075,.012,14);
    }
  }
  box('concrete:#978777',0,5.32,-3,7.36,.469,4.68);
  box('metal:#a7a5a0',3.457,5.65,-.568,.754,1.099,.723);
  function fold(i,j) {
    const t=i/36, v=j/8, sag=4*t*(1-t), u=t*19+v;
    return [-3.83+6.97*t,5.77+v*(1.021-.265*sag+.042*Math.sin(u)+.02*Math.sin(5*u)),
      -.229+.07*Math.cos(u*2)+.105*Math.sin(21*v+6*sag)+.046*Math.sin(i+v*16)];
  }
  for(let i=0;i<36;i++) for(let j=0;j<8;j++)
    b.quad('fabric:#79756e',fold(i,j),fold(i+1,j),fold(i+1,j+1),fold(i,j+1));
  // Hung flower troughs, with individual straps, rims, and trailing sprays.
  for (const x of [-3.03,-1.9,-.77,.71,1.74]) {
    const z=bow(x)+.155;
    box('stone:#b86d51',x,.805,z,.611,.187,.178);
    box('stone:#ce8666',x,.967,z,.644,.045,.203);
    box(coal,x,1.009,z,.577,.01,.163);
    for(const s of sides) {
      box(dark,x+s*.204,.793,z+.107,.022,.23,.015);
      box(dark,x+s*.204,.778,z-.03,.025,.02,.29);
    }
    for(let i=0;i<5;i++) leaves(x+.112*(i-2),1.01,z+.014,.119+.024*Math.cos(x*7+i),i);
    for(let i=0;i<3;i++) leaves(x-.146+i*.039,1.005-i*.067,z+.108,.073,i);
  }
  // Small double-faced pavement slate at the middle jamb.
  for(const s of sides) {
    const p=(u,y)=>[u,y,-.229+u*.245+s*(1-y)*.148];
    b.quad('#352d2b',p(-.21,.2),p(.21,.2),p(.21,1),p(-.21,1));
    for(const x of [-.21,.21]) rod(wood,p(x,0),p(x,1),.019,.019,5);
    for(const y of [.2,.985]) rod(wood,p(-.21,y),p(.21,y),.017);
    for(let j=0;j<7;j++) {const y=.863-.086*j; rod('#b5a28a',p(-.155,y),p(.093+.047*Math.sin(j),y+.011),.005,.003,4);}
  }
  room(b,leaves,arc);
}

function room(b,leaves,arc) {
  const box=b.box.bind(b), rod=b.rod.bind(b), disc=b.disc.bind(b);
  // Each oblong leather pad pulls in at the meeting of four diamonds.
  function pad(from,to,n,y,h,p) {
    for(let i=0;i<n;i++) {
      const v=(u,t,d)=>p(from+(to-from)*(i+u)/n,y+t*h,d);
      for (const [a,c] of [[0,0],[0,1],[1,1],[1,0]]) {
        const k=v(a,c,.033), edge=v(a,.5,.005), top=v(.5,c,.005), mid=v(.5,.5,.07);
        b.quad(wine,k,edge,mid,top);
        b.quad(wine,k,top,v(.5,c,-.004),v(a,c,-.004));
      }
    }
  }
  for (const [l,r] of [[-3.57,-.28],[.29,2.02]]) {
    arc(coal,l,r,.01,.342,-.21,.475);
    arc(wine,l,r,.352,.092,-.211,.547);
    arc(red,l,r,.441,.601,-.144,.105);
    pad(l,r,Math.round((r-l)/.31),.682,.255,(x,y,d)=>[x,y,bow(x)-.25-d]);
  }
  box(coal,-3.39,.01,-1.647,.49,.342,.922);
  box(wine,-3.4,.352,-1.647,.57,.092,.922);
  pad(-2.10,-.83,4,.682,.255,(z,y,d)=>[-3.699+d,y,z]);
  rod(cream,[2.018,0,-1.135],[2.018,1.016,-1.135],.019);
  rod(cream,[2.018,1.016,-1.135],[2.018,1.033,-.508],.019);
  // Round-cornered dark tops on cruciform steel feet; paper menus and napkins.
  for (const x of [-2.7,-1.22,.97]) {
    const z=-1.43;
    disc(dark,x,z,.048,.045,.045,.663,9);
    for(const s of [-1,1]) {
      box(dark,x+s*.204,.027,z,.409,.04,.036);
      box(dark,x,.028,z+s*.161,.036,.041,.322);
      box(coal,x+s*.493,.709,z,.056,.038,.602);
      for(const t of [-1,1]) disc(coal,x+s*.466,z+t*.30,.709,.055,.055,.038,9);
    }
    box(coal,x,.708,z,.932,.04,.71);
    box(wood,x-.215,.748,z+.15,.205,.048,.098);
    box('#e3c18f',x-.215,.796,z+.15,.175,.132,.007);
    for(let i=0;i<5;i++) box(wood,x-.215,.82+i*.02,z+.145,.116,.004,.005);
    box(stone,x-.09,.748,z+.032,.158,.057,.086);
    b.quad(milk,[x-.15,.804,z+.03],[x-.027,.804,z+.03],[x-.068,.861,z+.054],[x-.132,.834,z+.042]);
  }
  disc(milk,1.191,-1.57,.749,.08,.08,.008,14);
  b.lathe('#eedab5',1.191,-1.57,.757,[[.031,0],[.045,.084],[.039,.084],[.037,.071]],12);
  disc(coal,1.191,-1.57,.824,.039,.039,.007,12);
  for (const [x,z,h] of [[-.21,-1.5,.44],[-1.4,-3.19,.68]]) {
    disc(wine,x,z,h,.211,.211,.059,16);
    for(const s of [-1,1]) for(const t of [-1,1])
      rod('metal:#918273',[x+s*.173,.01,z+t*.154],[x+s*.132,h+.019,z+t*.11],.014);
    for(const s of [-1,1]) rod(brass,[x+s*.144,h,z+.111],[x+s*.144,h+.397,z+.19],.012);
    box(wine,x,h+.184,z+.166,.336,.226,.069);
  }
  // L of brass-coloured studded squares on the black floor.
  for(let i=0;i<10;i++) {
    const x=i<6?1.115-i*.21:.065, z=i<6?-2.206:-2.206-(i-5)*.21;
    b.floor('stone:#b69a63',x,z,.206,.206,.005);
    for(let j=0;j<25;j++) b.floor('#dbba7a',x+.038*(j%5-2),z+.038*(Math.floor(j/5)-2),.019,.019,.008);
  }
  // TV, small picture and split AC unit mounted down the central pier.
  box(dark,0,1.355,-.917,.83,.474,.086);
  box('#13151a',0,1.377,-.965,.797,.436,.017);
  box(cream,0,2.137,-.965,1.272,.346,.283);
  box(dark,0,2.163,-1.11,1.18,.075,.022);
  box(stone,0,2.194,-1.126,1.148,.019,.02);
  box(wood,0,1.078,-.863,.352,.258,.06);
  box(stone,0,1.097,-.896,.315,.22,.02);
  box(coal,0,1.127,-.911,.21,.157,.012);
  // Extractor in the top left light.
  box(cream,-3.34,2.053,-.651,.424,.415,.088);
  box('#9d8661',-3.34,2.077,-.701,.37,.366,.022);
  for(let i=0;i<6;i++) {
    const t=i*Math.PI/3, p=(a,r)=>[-3.34+r*Math.sin(t+a),2.26+r*Math.cos(t+a),-.72];
    b.quad(stone,p(0,.026),p(-.52,.118),p(.03,.181),p(.51,.095));
  }
  b.ball(cream,-3.34,2.26,-.723,.048,.048,.03,8);
  // Framed view of this same shop, below a coffee-cup wall clock.
  box(wood,-3.67,1.318,-1.316,.088,.607,.85);
  box(red,-3.617,1.349,-1.316,.021,.545,.793);
  for (const y of [1.459,1.707]) for(const z of [-1.483,-1.14]) {
    box('#4f3924',-3.604,y,z,.013,.132,.314);
    for(const s of [-1,1]) box(lamp,-3.593,y+.013,z+s*.076,.012,.105,.113);
  }
  box(cream,-3.642,2.04,-1.525,.06,.142,.213);
  box(milk,-3.598,2.043,-1.525,.035,.092,.116);
  for(let i=0;i<5;i++) box(cream,-3.64,1.964+i*.052,-1.306,.106,.054,.231+.039*i);
  for(const [z,y] of [[-1.397,2.127],[-1.222,2.169]]) rod(dark,[-3.577,2.102,-1.306],[-3.577,y,z],.007);
  // Upstairs plants silhouetted in the night photograph.
  for(const s of [-1,1]) {
    arc(stone,s<0?-3.58:.22,s<0?-.22:3.58,3.396,.065,-.076,.414);
    for(let j=0;j<5;j++) {
      const x=s*(.55+j*.638), z=bow(x)-.283, r=[.136,.09,.113,.103,.15][j];
      b.lathe(j%2?stone:wood,x,z,3.461,[[r*.71,0],[r,1.54*r],[r*1.1,1.54*r],[r*1.1,1.72*r],[0,1.72*r]],9);
      leaves(x,3.46+r*1.65,z,2*r,j);
    }
    for (const z of [-1.65,-3.61]) {
      disc(brass,s*1.87,z,5.044,.195,.195,.076);
      disc(lamp,s*1.87,z,5.037,.165,.165,.018);
    }
  }
  // Counter, tufted pelmet with warm strip and the flared ribbed copper hood.
  box(coal,-1.49,.018,-3.824,4.35,.956,.731);
  box('stone:#2c2420',-1.49,.974,-3.824,4.408,.065,.836);
  box(wood,-1.062,2.18,-3.68,3.59,.41,.62);
  pad(-2.849,.724,12,2.186,.398,(x,y,d)=>[x,y,-3.37+d]);
  box(lamp,-1.062,2.166,-3.572,3.49,.017,.089);
  b.lathe(brass,-3.174,-3.43,1.904,[[.487,0],[.487,.148],[.196,.511],[.196,.69]],24);
  for(let i=0;i<26;i++) {
    const c=Math.cos(i*Math.PI/13),s=Math.sin(i*Math.PI/13);
    rod('metal:#dbaf75',[-3.174+.486*c,2.055,-3.43+.486*s],[-3.174+.196*c,2.416,-3.43+.196*s],.009,.006,5);
  }
  disc(lamp,-3.174,-3.43,1.91,.427,.427,.019);
  box(dark,-1.1,1.041,-3.699,.503,.031,.326);
  box('#312a24',-1.1,1.07,-3.566,.502,.297,.023);
  box('#7da1a7',-1.1,1.091,-3.582,.463,.258,.011);
  box('metal:#bfae96',.135,1.04,-3.845,.821,.451,.495);
  box(dark,.135,1.13,-3.593,.754,.203,.03);
  for(const x of [-.11,.12,.35]) {
    rod(dark,[x,1.311,-3.599],[x-.062,1.292,-3.408],.018,.021);
    disc(milk,x,-3.738,1.491,.055,.055,.076,10);
    box(lamp,x,1.38,-3.588,.055,.031,.017);
  }
  box(wood,-1.648,0,-5.24,4.017,2.585,.41);
  for (const y of [1.022,1.527,2.042]) {
    box(coal,-1.648,y,-4.981,4.06,.051,.365);
    box(lamp,-1.648,y-.021,-4.914,3.957,.011,.061);
    for(let j=0;j<14;j++) {
      const x=-3.437+j*.276, h=.197+.084*Math.sin(7*j+y);
      b.lathe([wood,'#4e4e30',stone,brass][j%4],x,-4.918,y+.052,[[.078,0],[.078,h],[.038,h+.046],[.038,h+.12],[0,h+.12]],7);
      disc('#e2c9a0',x,-4.918,y+.081,.081,.081,.066,7);
    }
  }
  // Light-box risers up the right wall, then turning left against the back wall.
  const rise=2.74/16;
  for (let i=0;i<16;i++) {
    const left=i>5, run=i===5?1.22:i<5?.233:.209;
    const x=left?2.57-(i-5.5)*run:3.135, z=i===5?-4.81:left?-4.81:-3.035-(i+.5)*run, y=i*rise;
    box(wood,x,0,z,left?run:1.13,y+rise-.013,left?1.22:run);
    box(coal,x,y+rise-.013,z,left?run:1.13,.013,left?1.22:run);
    box(lamp,x+(left?run/2:0),y+.021,z+(left?0:run/2),left?.009:.927,rise-.054,left?1:.009);
  }
  for (const [x,y,z] of [[2.566,0,-3.063],[2.566,.851,-4.199],[1.53,1.78,-4.199],[.48,2.74,-4.199]])
    rod(brass,[x,y,z],[x,y+.86,z],.029);
  rod(coal,[2.566,.86,-3.063],[2.566,1.711,-4.199],.043);
  rod(coal,[2.566,1.711,-4.199],[.48,3.6,-4.199],.043);
}
