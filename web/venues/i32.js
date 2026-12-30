// Gharani St, next to Bank Melli. The two exterior shots overlap at the spout end of the English panel.
export const venue = {
  name: 'Moby Dick', fa: 'رستوران موبی دیک',
  photos: [
    'https://seeiran.ir/رستوران-موبی‌دیک-تهران/', // Aug 2017, uploads suffixes -3 (street), -7, -8, -9 and unsuffixed (bakery & line)
    'https://restaurantguru.com/Moby-Dick-Tehran', // 404_502267115 (entry), 503771066, 503447042, 285187099, 503147787; table detail 503771067
  ],
  observed: 'Gharani by Bank Melli, same name and phone in both listings, map pin 35.711315,51.417821. Blue no. ۱۹۲ between the sliding bakery window and the recessed glass doors. White whale and red lettering on fading blue, raised grille, two trees. Burgundy high backs, brown tables, steel columns, square lights, queue rail, white price boards, steam pans, salad case and tiered drinks.',
  estimated: 'Historical lunch service; Restaurant Guru now says permanently closed and gives 198 rather than the photographed 192. Sign halves joined by scale. Depth, spacing, rear pass, planting and upper window returns inferred; family floor suggested only. Display and table settings combine several dates.',
  width: 8.6, depth: 13.2, entry: 2.1, eye: [.88, 5.38, .122], aim: [.29, 0],
  solids: [[0,-13.12,4.3,.08],[-4.22,-6.6,.08,6.6],[4.22,-6.6,.08,6.6],
    [-1.56,-.44,2.74,.44],[3.66,-.44,.64,.44],[1.2,-1.25,.085,.46],[3,-1.25,.085,.46],
    [-3.16,-1.8,1.01,1],[-2.65,-6.06,1.51,3.55],[0,-12.48,4.15,.59],
    [.235,-6.12,.035,3.09],[.86,-6.776,.47,3.706],[3.42,-6.07,.5,4.29],[3.52,-1.15,.24,.25]]
};

const steel = 'metal:#afaead', rim = 'metal:#e4ded0', iron = 'metal:#555353', coal = '#302e2e';
const white = '#fff8e6', glass = 'glass:#92a7a4', wine = 'fabric:#732b36', red = '#e15660';
const sides = [-1,1], {cos, sin, PI} = Math;

function fascia(b, sign) {
  b.box(iron,0,2.96,.14,8.56,1.43,.41);
  for (const y of [2.96,4.36]) b.box(rim,0,y,.354,8.56,.03,.027);
  // Sun-faded blue field and a pair of white-keylined, hand-painted alphabets.
  const shades = [[101,150,179],[113,169,196],[127,183,210],[188,218,226],[242,238,229]];
  for(let i=0;i<64;i++) {
    const y = 2.99+i*.0214, j=Math.floor(i/16), t=(i%16)/16;
    const c='#'+shades[j].map((v,k)=>Math.round(v*(1-t)+shades[j+1][k]*t).toString(16)).join('');
    b.quad(c,[-4.25,y,.35],[4.25,y,.35],[4.25,y+.0214,.35],[-4.25,y+.0214,.35]);
  }
  // In-plane brush with the nib normal to the centre line at each sample.
  function brush(c,z,r,path) {
    let a, d;
    path.forEach(([x,y],i) => {
      const [u,v] = path[i-1] || [x,y], [p,q] = path[i+1] || [x,y];
      const l = Math.hypot(p-u,q-v), dx = (p-u)/l*r, dy = (q-v)/l*r;
      const cap = i === 0 ? -.55 : i === path.length-1 ? .55 : 0;
      const lo = [x+cap*dx+dy,y+cap*dy-dx,z], hi = [x+cap*dx-dy,y+cap*dy+dx,z];
      if (i) b.quad(c,a,lo,hi,d);
      a = lo; d = hi;
    });
  }
  // Strokes on a 9 by 9 grid, including the slab serifs.
  const letters = { M:'1019457980 0030 6090', O:'1517283959687773625030211215',
    B:'1910 095978765515 15557472615000', Y:'094589 4540 2060', D:'1019 09597783611000',
    I:'1959 3930 1050', C:'8759291712205082', K:'1019 1479 3470 0030 0939',
    R:'1019 095978765414 4470 0030', E:'7919 1910 1070 1464 7779 7072',
    S:'775929171635647371502011', T:'0989 4940 2060 0709 8789', A:'10395980 2363 0030 6090',
    U:'191231617279 0929 5989', N:'1019 1970 7079 0030 5989' };
  for (const [c,z,e] of [[white,.358,.014],[red,.364,0]]) {
    for (const [text,y] of [['MOBY DICK',3.84],['RESTAURANT',3.28]]) {
      const step = 2.85/(text==='MOBY DICK'?8.55:10);
      [...text].forEach((letter,j) => {
        if (letter !== ' ') for (const line of letters[letter].split(' '))
          brush(c,z,.035+e,line.match(/../g).map(([x,h]) => [-3.992+step*(j-(y>3.5&&j>4?.45:0)+.091*x+.004*h),y+.033*h]));
      });
    }
    const fa = (r,...xy) => brush(c,z,r+e,xy.map(([x,h]) => [1.36+x/100,3.51+h/100]));
    fa(.057,[3,21],[12,18],[25,17],[36,17],[45,19],[50,22],[49,27],[39,44],[70,61]);
    fa(.056,[49,26],[57,21],[64,22],[71,30]);
    fa(.012,[15,33],[20,37],[19,39],[23,43]);
    fa(.059,[86,38],[96,30],[96,28],[86,18]);
    fa(.06,[122,37],[119,25],[119,18],[123,13],[132,10],[142,10],[151,13],[156,18],[146,25],[155,30],[160,37],[157,47]);
    fa(.054,[175,12],[183,19],[189,29],[186,33],[178,32],[174,28],[177,24],[184,22],[194,23],[201,35],[201,42],[219,30],[215,23],[209,21],[201,25],[198,31]);
    for (const [x,h] of [[61,5],[72,6],[162,4]]) b.rod(c,[1.36+x/100,3.51+h/100,z-.002],[1.36+x/100,3.51+h/100,z],.057+e,.057+e,14);
  }
  sign(2.59,3.22,.366,3.4,.375,'رستوران سلف سرویس','','transparent',red);
  // Squared nose, notched chin, rising flukes and three jets.
  function fill(rows) {
    const p = ([x,a,h],s) => [x,3.07+(s?h:a),.362];
    rows.slice(1).forEach((q,i) => b.quad(white,p(rows[i]),p(q),p(q,1),p(rows[i],1)));
  }
  fill([[-1.03,.22,.59],[-1,.14,.67],[-.92,.08,.72],[-.82,.05,.735],[-.7,.12,.74],[-.56,.05,.74],[-.36,.015,.74],[-.2,.03,.74],[-.04,.09,.74],[.06,.17,.74],[.15,.13,.71],[.22,.11,.64],[.29,.1,.47],[.38,.1,.34],[.49,.12,.29],[.57,.14,.28],[.66,.1,.3],[.75,.11,.38],[.81,.18,.47],[.83,.26,.38]]);
  brush(white,.363,.072,[[.75,3.38],[.77,3.53],[.73,3.67],[.72,3.75],[.79,3.87],[.9,3.96]]);
  fill([[.29,.87,.87],[.38,.8,.86],[.54,.75,.88],[.6,.71,.87],[.67,.6,.81],[.73,.55,.72]]);
  fill([[.66,.67,.77],[.76,.7,.88],[.89,.85,.96],[1.05,1,1]]);
  for (const s of sides) brush('#527e97',.365,.012,[[-.48,3.81],[-.49,4.06],[-.49+s*.05,4.18],[-.49+s*.14,4.24],[-.49+s*.2,4.21],[-.49+s*.21,4.14],[-.49+s*.15,4.18],[-.49+s*.08,4.15],[-.49,4.04]]);
  brush('#527e97',.365,.012,[[-.5,4.08],[-.54,4.26],[-.51,4.33],[-.48,4.27],[-.49,4.12]]);
  brush('#c47d82',.366,.018,[[-1.01,3.27],[-.91,3.27],[-.78,3.29],[-.64,3.35],[-.54,3.43]]);
  brush(iron,.366,.015,[[-.77,3.56],[-.75,3.61],[-.71,3.63],[-.67,3.6]]);
  b.rod('#e6a3a0',[-.7,3.45,.363],[-.7,3.45,.37],.081,.081,18);
  b.rod(iron,[-.67,3.45,.371],[-.67,3.45,.377],.036,.036,12);
}

function tree(b,x,long) {
  b.lathe('stone:#858c78',x,-.4,0,[[.163,0],[.207,.34],[.22,.35],[.22,.392],[.19,.392],[.187,.35]],14);
  b.disc('#443126',x,-.4,.35,.19,.19,.012,12);
  const wood = 'wood:#af8c61';
  b.rod(wood,[x,.36,-.4],[x-.075,1.49,-.41],.027,.016);
  for (let i=0;i<29;i++) {
    const t=i*2.4, a=x-.06+.298*cos(t), d=-.39+.174*sin(t), y=2.06-(i%10)*(long?.074:.137);
    b.rod(wood,[x-.056,Math.max(.49,y-.49),-.4],[a,y,d],.011,.003,4);
    for (let j=0;j<7;j++) {
      const h=t+j*1.76, dx=cos(h)*.216, dz=sin(h)*.149, w=long?.022:.055;
      const p=(u,v,r)=>[a+u*dx+v*w*sin(h),y+r,d+u*dz-v*w*cos(h)];
      const c=(long ? ['#6c8444','#8d9f63','#51693d'] : ['#395334','#506b3a','#789354'])[(i+j)%3];
      b.quad(c,p(0,0,0),p(.47,1,.04),p(.76,.6,0),p(.53,-1,.026));
      b.quad(c,p(.53,-1,.026),p(.76,.6,0),p(1,0,long?-.24-j*.02:-.11),p(.8,-.52,-.035));
    }
  }
}

function bottle(b,x,y,z,c) {
  b.lathe(c,x,z,y,[[.034,0],[.035,.13],[.016,.171],[.013,.219],[0,.219]],7);
  b.lathe(c===coal?'#cfaf50':'#324775',x,z,y,[[.0355,.034],[.0355,.102]],7);
}

function table(b,x,z,j) {
  b.disc(iron,x,z,.005,.273,.273,.024,12);
  b.disc(steel,x,z,.029,.052,.052,.681,8);
  b.box('wood:#915629',x,.709,z,.819,.055,.789);
  b.box('stone:#af7e54',x,.763,z,.78,.009,.75);
  for (const s of sides) {
    const v=z+s*.538;
    b.box(wine,x,.418,v,.415,.052,.41);
    for (const u of sides) {
      for (const k of sides) b.rod(steel,[x+u*.181,.006,v+k*.184],[x+u*.179,.437,v+k*.164],.011,.013,5);
      b.rod(rim,[x+u*.202,.44,v+s*.17],[x+u*.173,.79,v+s*.21],.011,.009,5);
    }
    // Waisted, scooped vinyl backs with the top kicked out.
    const back = [[.446,.177,.208],[.62,.164,.18],[.79,.215,.169],[1.028,.24,.192],[1.053,.241,.179]];
    const p=([h,d,w],u,t=0)=>[x+u*w,h,v+s*(d-.025*u*u+t)];
    for(let i=1;i<back.length;i++) for(const u of sides) {
      const a=back[i-1], q=back[i];
      b.quad(wine,p(a,0),p(a,u),p(q,u),p(q,0));
      b.quad(wine,p(a,0,.027),p(a,u,.027),p(q,u,.027),p(q,0,.027));
      b.quad('fabric:#86343e',p(a,u),p(q,u),p(q,u,.027),p(a,u,.027));
      if(i===4) b.quad(wine,p(q,0),p(q,u),p(q,u,.027),p(q,0,.027));
    }
  }
  b.box(j%3?'#2371ae':'#b3383e',x+.27,.772,z,.113,.083,.217);
  b.quad(white,[x+.27,.855,z-.078],[x+.25,.913,z-.07],[x+.279,.902,z+.023],[x+.27,.855,z+.076]);
  for (const d of [-.03,.026]) b.lathe(steel,x+.156,z+d,.772,[[.022,0],[.022,.052],[.012,.063],[0,.065]],6);
  if(j%3===0) {
    b.box('#ed761a',x-.115,.772,z+.127,.438,.015,.316);
    b.disc(white,x-.14,z+.127,.788,.139,.129,.017,14);
    b.lathe('#eedc95',x-.14,z+.127,.805,[[.114,0],[.081,.031],[0,.046]],10);
    b.disc('#ffbe3a',x-.14,z+.127,.843,.049,.036,.007,8);
    bottle(b,x-.238,.772,z-.14,coal);
  }
}

function kitchen(b,sign) {
  const box = (...args) => b.box(...args);
  const side = (c,x,y,z,w,h) => b.quad(c,[x,y,z+w/2],[x,y,z-w/2],[x,y+h,z-w/2],[x,y+h,z+w/2]);
  const plates = (x,y,z) => {
    for(let i=0;i<6;i++) b.lathe(white,x,z,y+i*.017,[[.078,0],[.1,.014]],9);
    b.disc(white,x,z,y+.101,.1,.1,.005,9);
  };
  // Stainless-clad back pass and row of lit cabinets glimpsed beyond the aisle.
  box(steel,0,0,-12.38,8.25,2.77,.91);
  box(coal,.4,.96,-11.905,7.05,1.14,.062);
  for(let i=0;i<5;i++) {
    const x=-1.87+i*.96;
    box(iron,x,1,-11.85,.926,.986,.061);
    box('glass:#77a6bd',x,1.02,-11.78,.874,.94,.01);
    box('glow:#bce5d2',x,1.73,-11.77,.841,.191,.02);
    for(const y of [1.24,1.495]) box(steel,x,y,-11.809,.9,.026,.067);
  }
  for (const x of [-1.34,.04,2.64]) {
    box(iron,x,2.206,-11.876,.836,.446,.14);
    for(let i=0;i<7;i++) box(steel,x,2.23+i*.056,-11.79,.79,.016,.051);
  }
  box('metal:#d6ceb7',1.33,2.145,-11.775,1.47,.485,.32);
  box(iron,1.33,2.211,-11.606,1.36,.1,.03);
  box(steel,-4.067,0,-6.28,.15,2.73,11.29);
  for(let i=0;i<19;i++) box(iron,-3.984,.1,-.9-i*.59,.017,2.59,.015);
  // Front griddle and bread-making station behind the big sliders.
  box(iron,-3.63,0,-1.554,.758,1.07,1.46);
  box(steel,-3.66,1.824,-1.57,.745,.57,1.46);
  b.quad(steel,[-3.29,1.825,-.84],[-3.29,1.825,-2.3],[-3.026,1.627,-2.3],[-3.026,1.627,-.84]);
  box('glow:#fff3dd',-3.317,1.61,-1.595,.46,.017,1.35);
  box('stone:#b9af95',-2.535,0,-1.61,.71,.947,1.57);
  b.disc('#f3e5b7',-2.534,-1.613,.947,.137,.203,.018,16);
  b.rod('#71829c',[-2.348,1,-1.831],[-2.348,1,-1.389],.039);
  for (const x of [-2.4,-2.66,-3.45]) plates(x,x===-3.45?1.07:.947,-1.022);

  // Menu panels above the hot pass. The large board has three sets of item/price columns.
  for(const [z,n] of [[-3.854,1],[-5.37,3],[-6.893,1]]) {
    box(iron,-3.909,1.455,z,.155,1.139,n*.711+.052);
    box('#f3efe0',-3.82,1.481,z,.031,1.086,n*.711);
    for(let i=0;i<=14;i++) side('#544e51',-3.8,1.567+.062*i,z,n*.711-.03,.004);
    for(let j=0;j<n;j++) {
      const v=z-.355*n+j*.71;
      for(const d of [.011,.526,.699]) side('#313040',-3.797,1.567,v+d,.009,.87);
      for(let i=0;i<14;i++) {
        const w=.163+((i*5+j*3)%9)*.031;
        side('#4c4645',-3.791,1.592+i*.062,v+.034+w/2,w,.016);
        side('#b05244',-3.79,1.591+i*.062,v+.608,.083,.013);
      }
    }
  }
  sign(-3.79,2.5,-5.37,1.85,.126,'غذائی که روزانه عرضه می گردد','','transparent','#803328',PI/2);
  sign(-3.79,2.496,-6.893,.672,.11,'غذاهای فصلی با سفارش قبلی','','transparent','#803328',PI/2);
  for (const z of [-2.907,-7.93]) {
    box('metal:#ded8c4',-3.808,2.065,z,.338,.427,1.046);
    box(iron,-3.628,2.12,z,.035,.063,.952);
    box('wood:#68431c',-3.899,1.524,z,.185,.411,.576);
    side('#e4c78c',-3.794,1.564,z,.491,.332);
  }
  box(iron,-3.535,0,-5.371,.901,.885,5.691);
  box(steel,-3.519,.884,-5.371,.951,.06,5.749);
  const food = ['#e7cb71','#87502f','#f3e9b5','#a25025','#ecc249','#75804a'];
  for(let i=0;i<16;i++) {
    const z=-2.761-i*.346;
    box(iron,-3.494,.944,z,.742,.025,.324);
    b.floor(food[i%6],-3.491,z,.701,.279,.971);
    b.rod(steel,[-3.438,.977,z],[-3.089,1.058,z-.086],.016,.008,4);
  }
  box(steel,-3.572,1.317,-5.365,.454,.041,5.591);
  box('glow:#ffffee',-3.44,1.291,-5.365,.075,.025,5.484);
  for (const z of [-2.6,-4.33,-6,-8.115]) {
    box(steel,-3.391,.94,z,.032,.377,.032);
    plates(-3.554,1.358,z+.123);
  }
  // Cold case and tray runners on the customer's side, followed by drinks.
  box('metal:#908f89',-1.947,0,-5.986,.889,.85,7.103);
  box(iron,-1.49,.011,-5.986,.04,.113,7.089);
  for(let i=0;i<7;i++) {
    const z=-2.948-i*1.01;
    box(steel,-1.489,.174,z,.033,.541,.976);
    b.rod(iron,[-1.469,.622,z-.325],[-1.438,.622,z-.325],.024);
  }
  box(steel,-1.778,.842,-5.986,1.235,.048,7.103);
  for(const x of [-1.22,-1.35,-1.48]) box(rim,x,.89,-5.99,.022,.018,7.06);
  for(const z of [-2.47,-4.32,-6.17,-8.02]) box(steel,-1.93,.89,z,.493,.413,.041);
  b.quad(glass,[-1.661,.89,-2.47],[-1.661,.89,-8.02],[-1.785,1.292,-8.02],[-1.785,1.292,-2.47]);
  box(steel,-2.015,1.275,-5.24,.515,.114,5.612);
  box('glow:#e8fafa',-1.941,1.259,-5.24,.317,.014,5.552);
  for(let i=0;i<19;i++) {
    const z=-2.63-i*.288;
    b.lathe(white,-1.936,z,.89,[[.063,0],[.108,.066]],9);
    b.disc(['#709238','#d0b576','#e08442','#f2ebdf'][i%4],-1.936,z,.95,.101,.101,.006,9);
    if(i%4===0) {
      const tag=(d,y)=>[-1.649-(y-.89)*.309,y,z+d];
      b.quad(white,tag(.185,1.052),tag(-.185,1.052),tag(-.185,1.279),tag(.185,1.279));
      side('#ebe2b5',-1.752,1.279,z,.101,.103);
    }
  }
  for (const z of [-3.6,-5.93]) {
    box('#e97417',-1.362,.91,z,.304,.018,.425);
    b.disc(white,-1.366,z+.103,.928,.074,.074,.053,9);
    b.rod(steel,[-1.454,.936,z-.163],[-1.422,.939,z+.041],.007);
  }
  for (const z of [-8.061,-9.41]) box(steel,-1.938,.89,z,.46,.535,.037);
  for(let i=0;i<3;i++) {
    const y=.89+i*.25;
    box(steel,-1.94,y,-8.732,.48,.032,1.384);
    for(let j=0;j<13;j++) {
      const z=-8.138-j*.099;
      if(i===1) b.disc(['#9b1d1b',coal,'#3f7ba1'][j%3],-1.789,z,y+.032,.036,.036,.136,6);
      else bottle(b,-1.79,y+.032,z,[coal,'#f3edc8',coal,'#f4981d'][Math.floor(j/4)]);
    }
  }
  for(let i=0;i<6;i++) b.rod(steel,[.235,.01,-3.08-i*1.21],[.235,.881,-3.08-i*1.21],.021,.021,6);
  b.rod(rim,[.235,.88,-3.04],[.235,.88,-9.21],.031,.031,8);
}

export function draw(b,sign) {
  const box = (...args) => b.box(...args);
  box('tile:#776359',0,-.12,-6.6,8.6,.12,13.2);
  box('plaster:#e1dccd',0,2.79,-6.83,8.3,.26,12.74);
  box('plaster:#bfae9f',0,0,-13.12,8.6,5.56,.16);
  for (const s of sides) {
    box('stone:#d8d2c7',s*4.22,0,-6.52,.16,5.56,13.04);
    box(iron,s*4.115,0,-6.65,.055,.14,12.78);
    box('plaster:#bc9f8b',s*4.037,2.5,-6.66,.2,.29,12.76);
  }
  box('concrete:#a9a197',0,5.56,-6.6,8.6,.15,13.2);
  box('stone:#e4ddcc',0,0,-.39,.46,5.56,.78);
  box(iron,0,2.76,-.234,8.33,.35,.44);
  box('plaster:#b2a59a',0,3.05,-.18,8.3,1.27,.28);
  for (const s of sides) {
    box('glass:#6c716f',s*2.18,4.32,-.32,3.9,1.24,.018);
    for (const x of [.269,1.49,1.575,2.86,2.946,4.075]) box(steel,s*x,4.31,-.23,.077,1.25,.25);
  }
  for (const x of [-2.49,2.4]) {
    box('metal:#d3cbbb',x,4.3,-.192,.92,.6,.335);
    box(iron,x-.13,4.38,-.068,.59,.47,.093);
    for (let i=0;i<12;i++) box(steel,x-.13,4.4+i*.038,-.019,.575,.012,.014);
  }
  fascia(b,sign);

  // Accordion shutter stacked to one side of the bakehouse sliders; extractor in the last transom.
  box(iron,-2.18,2.23,-.27,3.9,.6,.26);
  for(let i=0;i<7;i++) box('metal:#c1bba8',-3.85+.551*i,2.3,-.124,.54,.49,.038);
  b.rod(coal,[-.54,2.55,-.11],[-.54,2.55,-.064],.205,.205,24);
  b.rod(iron,[-.54,2.55,-.063],[-.54,2.55,-.034],.077,.077,12);
  for(const x of [-3.08,-1.25]) box(glass,x,.035,-.37,1.83,2.19,.014);
  box(iron,-.29,0,-.367,.121,2.31,.154);
  box(iron,4.06,0,-.786,.16,2.78,.175);
  box(steel,2.18,2.694,-.665,3.8,.079,.454);
  box(iron,2.18,2.513,-.81,3.8,.187,.055);
  box(steel,2.1,2.154,-.855,1.84,.022,.088);
  for(const x of [-4.02,-2.16,-.345]) box(rim,x,0,-.35,.067,2.24,.088);
  for(const y of [.015,2.2,2.34]) box(rim,-2.19,y,-.294,3.85,.052,.23);
  for(let i=0;i<10;i++) box(steel,-4.06+i*.033,.018,-.215,.029,2.18,.27);
  box(steel,0,2.385,-.033,.267,.177,.082);
  sign(0,2.48,.013,.235,.131,'۱۹۲','','#30517a',white);
  box(iron,2.18,2.54,-.58,3.88,.27,.39);
  for(let i=0;i<14;i++) for(const s of sides) for(const y of [2.598,2.734]) {
    const x=.265+i*.274;
    b.quad(steel,[x,y+s*.067,-.079],[x+.274,y-s*.067,-.079],[x+.274,y-s*.067+.009,-.079],[x,y+s*.067+.009,-.079]);
  }
  box(rim,2.164,2.469,-.089,3.86,.084,.093);
  for(const s of sides) box(iron,2.1+s*.093,2.499,-.044,.012,.025,.025);
  box(steel,2.1,2.522,-.028,.204,.014,.025);
  box(glass,2.18,2.16,-.81,3.86,.35,.018);
  sign(1.233,2.38,-.79,1.65,.18,'','88893295       Moby Dick','transparent','#ad3337');
  sign(3.022,2.38,-.79,1.65,.179,'۸۸۸۹۳۲۹۵       موبی دیک','','transparent','#ad262b');
  for(const s of sides) {
    const x=2.1+s*.91;
    box(glass,2.1+s*1.405,.018,-.81,.981,2.14,.017);
    box(iron,x,0,-.805,.036,2.18,.057);
    box(glass,x,.018,-1.258,.017,2.12,.894);
    for(const y of [.018,2.089]) box(rim,x,y,-.82,.205,.07,.155);
    for(const side of sides) {
      const u=x+side*.053;
      b.rod(rim,[u,.81,-1.554],[u,1.16,-1.554],.015);
      for (const y of [.845,1.127]) box(steel,(x+u)/2,y,-1.554,.057,.018,.02);
    }
    tree(b,2.1+s*1.484,s>0);
  }
  box(iron,2.1,0,-.809,1.8,.012,.17);
  box(rim,3.52,.52,-1.196,.369,.036,.362);
  for(const s of sides) for(const t of sides) box(rim,3.52+s*.161,0,-1.196+t*.165,.023,.52,.023);
  for (const x of [-3.49,-2.1,-.7,.7,2.1,3.49]) for(let i=0;i<10;i++) {
    const z=-1.24-i*1.21;
    if(x===.7&&(i===3||i===6)) continue;
    box(steel,x,2.765,z,.552,.024,.551);
    b.floor('glow:#ffebbe',x,z,.48,.48,2.761);
  }
  for(const z of [-4.818,-8.726]) {
    box(steel,.61,0,z,.381,2.79,.31);
    for (const s of sides) box(rim,.61+s*.126,.01,z,.018,2.765,.326);
  }
  for (let j=0;j<4;j++) {
    table(b,.89,-3.84-1.954*j,j);
    table(b,3.42,-2.56-2.34*j,j+4);
  }
  kitchen(b,sign);
}
