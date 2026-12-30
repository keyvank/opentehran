// Balad 6IQSwag0LcGhui, in order: poi_photo-256961 (dusk), 283700, 283696, 257708, 283701.
export const section = {
  title: 'Tirajeh II at dusk · illuminated channel letters',
  fa: 'تیراژه ۲ در غروب؛ حروف نورانی سردر',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/6IQSwag0LcGhui-5d4d6ccb6e284ee69c263f03767067a9.heic',
    'https://cdn.balad.ir/crowd-images/all/original/6IQSwag0LcGhui-a4f2412686ef4f82b581ffa0bd98a309.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/6IQSwag0LcGhui-a3588d9cad6b45fe8acded72f60b1548.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/6IQSwag0LcGhui-835e65adf18c4cdb895d57934a1c575f.heic',
    'https://cdn.balad.ir/crowd-images/all/original/6IQSwag0LcGhui-ea30ab494d864285ae46d0eb6cb8ec2e.jpg'
  ],
  observed: 'At dusk the slanted II and Persian lettering shine ivory with red edges above the amber glass corner. The recessed terracotta wing carries a two-colour H, green Hyperstar, pink Market, gold Food Court and rose Cinema, with cursive English below the last two.',
  estimated: 'Letter contours redrawn from the oblique night view and daylight close-up. Scale from the three glazing tiers; returns, stand-offs, light spill and depths estimated. The lobby lighting and rear service structure are abbreviated to frame the two sign faces.',
  camera: [9.4, 5.4, 23.5], target: [.9, 15, 0]
};

// Each pair gives opposite edges of a cut letter. Project onto its own wall,
// adding the painted returns and a wider pool of colour on the mounting surface.
function channels(b, x0, y0, z, sx, sy, depth) {
  function ribbon([light, edge, spill], ...pairs) {
    let last;
    for (const [x,y,u,v] of pairs) {
      const k = .64 * depth / Math.hypot((u-x)*sx,(v-y)*sy);
      const pt = (t,h) => [x0+(x+t*(u-x))*sx, y0-(y+t*(v-y))*sy, z+h];
      const row = [pt(-k,.012),pt(1+k,.012),pt(0,.018),pt(0,depth),pt(1,depth),pt(1,.018)];
      if (last) {
        for (const i of [0,2,3,4]) b.quad(i===0 ? spill : i===3 ? light : edge,last[i],last[i+1],row[i+1],row[i]);
      } else b.quad(edge,...row.slice(2));
      last = row;
    }
    b.quad(edge,...last.slice(2));
  }
  // Offset a pen path on both sides, mitring the joints short of the cusp.
  function pen(paint,w,...runs) {
    for (const path of runs) {
      const dirs = [];
      for (let i=2;i<path.length;i+=2) dirs.push(Math.atan2(path[i+1]-path[i-1],path[i]-path[i-2]));
      const pairs = [];
      for (let i=0;i<path.length;i+=2) {
        const x=path[i], y=path[i+1], a=dirs[i/2-1]??dirs[0], c=dirs[i/2]??a;
        const k=.5*w/Math.max(.5,1+Math.cos(a-c)), dx=k*(Math.sin(a)+Math.sin(c)), dy=k*(Math.cos(a)+Math.cos(c));
        pairs.push([x-dx,y+dy,x+dx,y-dy]);
      }
      ribbon(paint,...pairs);
    }
  }
  return {ribbon,pen};
}

function lettering(b) {
  const ivory=['glow:#fff4ce','metal:#e6371c','#69202a'], green=['glow:#2dff5e','metal:#078339','#223f23'];
  const pink=['glow:#ffdbd3','metal:#ea2445','#721c29'], gold=['glow:#fff2b0','metal:#ff9b28','#87431b'];
  const front=channels(b,-30.4,23.24,3.44,.028,.022,.24), wing=channels(b,.4,14.85,-3.39,.0196,.0185,.155);
  const mark=(...pairs)=>front.ribbon(ivory,...pairs);
  // II and the joining sweeps of تیراژه. Coordinates in the rectified sign plane.
  mark([306,80,377,84],[305,96,374,100]);
  mark([312,93,330,95],[298,113,313,114],[285,136,300,136],[275,160,293,161]);
  mark([339,95,369,98],[321,117,347,116],[307,141,329,139],[299,160,317,164]);
  mark([275,155,316,158],[270,171,312,173]);
  mark([458,78,457,103],[432,82,433,107],[407,90,411,114],[383,101,392,124],[360,118,374,138],
    [340,139,356,157],[326,164,341,175],[318,187,334,192],[315,207,331,208],[317,226,333,223],
    [322,239,337,233],[331,249,343,239],[344,255,353,243],[358,257,365,241],[378,253,380,235],
    [400,243,399,221],[424,225,419,203],[448,202,441,179],[472,174,462,151],[514,125,480,122]);
  mark([338,152,363,152],[348,173,364,163],[360,188,371,170],[373,196,381,172],[389,198,394,169],
    [405,194,406,161],[421,184,416,151],[435,170,422,140],[447,151,424,130],[451,135,421,123],
    [449,122,415,119],[443,112,407,117],[431,101,394,123]);
  mark([485,49,526,48],[482,69,519,70]); mark([467,77,535,79],[467,103,525,105]);
  mark([462,222,463,224],[492,195,486,221],[517,166,506,211],[538,135,528,192],
    [554,102,549,163],[564,62,571,121],[574,58,598,58]);
  mark([461,251,464,253],[501,228,491,253],[532,202,517,246],[555,175,541,234],
    [572,148,565,215],[582,124,588,186],[615,127,599,160]);
  mark([582,176,597,165],[591,188,603,177],[604,196,612,181],[617,198,620,179],[631,194,628,170],
    [644,184,643,127],[656,166,677,129]);
  mark([650,176,661,165],[656,193,667,179],[669,201,677,182],[684,203,687,175],
    [702,196,698,160],[720,179,711,124],[747,127,711,124]);
  mark([680,101,746,104],[687,87,750,92],[703,78,753,79]); mark([584,226,649,226],[577,250,639,251]);
  // مرکز خرید, including the exceptionally long horizontal strokes.
  front.pen(ivory,5,[706,303,720,303,725,286,737,286,742,292,741,301,733,305,721,302],
    [707,285,708,305,702,314],[538,304,697,304,693,297,679,289,689,281],[681,291,676,287],
    [538,286,538,307,534,314],[538,274,538,280],[356,304,526,304,524,292,518,289,505,290,505,298],
    [506,279,506,284],[356,285,356,308,352,314],[346,285,345,304,317,304],[333,304,330,292,321,284],[334,312,345,312]);
  // Hyperstar's split lozenge and slab-serif H.
  for (const s of [-1,1]) {
    const x=291+s*24;
    wing.ribbon(s<0?pink:green,...[[-50,43,42],[-35,64,32],[-18,86,24],[0,108,22],[18,86,24],[35,64,32],[50,43,42]]
      .map(([y,u,v])=>[291+s*u,104+y,291+s*v,104+y]));
    wing.pen(green,19,[x,75,x,135]);
    wing.pen(green,13,[x-21,75,x+21,75],[x-21,135,x+21,135]);
  }
  const {pen}=wing;
  pen(green,12,[890,38,892,74,896,80,946,80,951,73,933,60,924,64,924,73,946,80,961,80,964,74,939,50],
    [874,57,874,78,869,83,772,84],[834,57,834,82],[772,60,772,93,765,100,747,100],
    [731,42,735,94],[709,61,709,81,704,86,490,89,485,84,482,48],[690,61,691,84],[669,62,670,85],
    [627,63,628,87],[465,68,465,99,458,106,441,108]);
  for (const [x,y] of [[858,98],[871,98],[798,100],[812,100],[826,100],[586,51],[601,51]]) pen(green,9,[x-5,y,x+5,y]);
  pen(pink,9,[635,113,637,140,641,145,680,144,689,134,697,134,701,140,695,146,680,143],
    [620,128,620,146,610,155,598,156],[588,111,559,118,557,123,576,134,578,141,572,145,507,146,501,141,501,130],
    [501,138,495,147,457,150,450,147,447,132],[464,126,473,126],[476,126,485,126]);
  // سینما and فودکورت; keep the individual handwritten baselines below them.
  pen(pink,15,[548,213,551,253,565,253,583,237,592,238,597,249,594,254,585,255,576,250],
    [593,249,605,252,720,252,732,248,731,234],[708,237,708,251],[685,237,685,251],[655,237,655,252],[624,234,624,251]);
  pen(pink,11,[616,222,630,222],[638,273,651,273],[655,273,667,273]);
  const bowl=(x,y)=>[x,y,x+16,y-7,x+23,y-17,x+21,y-32,x+11,y-35,x+2,y-29,x+3,y-20,x+14,y-17,x+24,y-18];
  pen(gold,14,[424,254,457,254,456,234,449,228,440,231,438,242,454,244],bowl(401,273),[368,230,381,246,381,254,354,254],
    [342,218,329,230,341,246,341,254,314,254],bowl(292,273),[275,239,276,254,270,265,254,273],
    [256,239,256,254,249,257,207,257,201,252,201,239]);
  pen(gold,12,[442,211,455,211],[216,228,228,228],[231,228,243,228]);
  const loop=x=>[x+20,329,x+16,325,x+8,327,x,337,x,342,x+5,345,x+12,343,x+20,329,x+18,337,x+21,340,x+27,337];
  const cap=x=>[x+31,296,x+15,295,x+3,302,x,309,x+5,315,x+16,318,x+35,316,x+54,308,x+61,300,x+57,296,
    x+45,299,x+28,308,x+16,320,x+12,331,x+15,340,x+24,345,x+35,345,x+49,337,x+57,325,x+56,320,x+49,319,x+39,324,x+35,334,x+37,347];
  pen(gold,5,[204,333,197,329,201,316,211,307,226,304,252,310,264,308,266,303,259,300,246,302,235,310,
    215,338,206,344,197,344,193,339,194,333],[213,326,240,324],loop(241),loop(264),loop(286),[314,310,295,344,304,344,317,334],
    cap(335),loop(380),[418,326,407,341,409,345,417,343,433,326,423,344,430,344,444,327,451,328,447,342,452,344,474,325],
    [474,313,458,341,461,345,476,337],[456,324,482,324]);
  pen(pink,4.6,cap(538),[611,326,602,341,604,345,611,343,626,326,619,344,635,328,642,328,635,342,638,345,648,339,656,329,
    666,325,672,328,666,335,652,338,653,344,661,345,674,337,682,327,675,344,693,327,701,327,692,344,708,328,715,328,708,342,712,345,724,336],
    [612,318,619,318],loop(721),[748,326,738,343,745,345,762,333]);
}

export function draw(b) {
  const box=(...a)=>b.box(...a), iron='metal:#1b1b27', seam='metal:#53505a', black='#11131e', frame='metal:#51474a';
  // Dark open crown, recessed plant bay and the horizontal sun screen.
  box(black,-9.6,0,-7.2,41.6,24.5,6.8);
  for (const [x,w] of [[-25,10.8],[.8,20.8]]) box(iron,x,24.5,-7.2,w,3.2,6.8);
  box(iron,-9.6,27.7,-7.2,41.6,1.8,6.8);
  for (let i=0;i<36;i++) {
    const y=14.85+i*.41;
    for (const [x,w] of y>24.5 && y<27.7 ? [[-25,10.8],[.8,20.8]] : [[-9.6,41.6]]) {
      box(iron,x,y,-3.61,w,.18,.45);
      box('metal:#343747',x,y+.164,-3.38,w,.021,.065);
    }
  }
  box(black,15.8,0,-7.5,9.2,28,6.5);
  for (let i=0;i<3;i++) {
    const h=14.7+i*4.4;
    box(iron,15.7,h,-4,9,.25,.5);
    for (const s of [-1,1]) b.rod(iron,[14.8+s*1.6,h,-4],[14.8-s*1.6,h+4.4,-4],.13,.13,4);
  }
  for (let i=0;i<6;i++) box(seam,16.9+i*.62,14.7,-3.9,.26,14.9,.8);
  box('tile:#532e23',10.4,0,-4.75,20,14.85,2.7);
  for (let j=1;j<60;j++) box('#361e1b',10.4,j*.247,-3.4,20,.011,.012);
  for (let i=0;i<14;i++) box('#391d1b',.5+i*1.52,0,-3.4,.02,14.8,.012);
  for (const x of [3.4,15.8]) box(iron,x,11.2,-3.35,.055,3.58,.075);
  // Folded aluminium fascia wrapping the right return, below a lit glazed strip.
  box(black,-15,15.9,0,30.8,6.9,6.68);
  for (let i=0;i<12;i++) {
    const h=15.9+i*.575, coat=i%3===0?'metal:#282330':'metal:#25212e';
    box(coat,-15,h,0,30.8,.55,6.88);
    box(seam,-15,h+.541,0,30.81,.014,6.89);
  }
  box('glow:#aaa87e',-15,22.8,-.25,30.45,1.7,6.26);
  box(iron,-15,24.5,-.05,30.9,.34,6.95);
  for (let i=0;i<10;i++) {
    const x=-30.4+i*3.08;
    box(iron,x,22.8,3.27,.086,1.7,.37);
    box('glow:#fff6c9',x+1.54,24.38,3.14,1.8,.085,.12);
    b.quad('glass:#9cafab',[x,22.8,3.32],[x+3.08,22.8,3.32],[x+3.08,24.5,3.32],[x,24.5,3.32]);
  }
  for (const z of [-3.23,0,3.23]) box(iron,.29,22.8,z,.23,1.7,.105);
  // The illuminated void is visible behind continuous point-fixed glass.
  box('plaster:#aa6036',-15,0,-3.67,30.8,15.9,.5);
  for (const x of [-30.1,-21.16,-8.84,.1]) box(frame,x,0,3.06,.55,15.9,.54);
  for (let f=0;f<3;f++) {
    const h=f*5.3;
    box(frame,-15,h+4.8,0,30.8,.5,6.72);
    box('plaster:#cb905c',-15,h+4.72,-.3,30.5,.1,6.66);
    for (let i=0;i<10;i++) {
      const x=-28.86+i*3.08;
      box('glow:#f7b466',x,h+.36,-3.37,2.95,3.8,.1);
      box('metal:#913e29',x-1.54,h,-3.16,.22,4.8,.38);
      for (const z of [-1.9,1.4]) box('glow:#fff8bc',x,h+4.63,z,1.63,.105,.63);
      for (const y of [1,3.8]) box('glow:#ffe5a7',x,h+y,-3.21,2.7,.133,.16);
    }
  }
  box('plaster:#bf9270',.26,5.3,0,.2,2.15,6.7);
  for (let i=0;i<=20;i++) {
    const x=-30.4+i*1.54;
    if (i<20) b.quad('glass:#97a9ad',[x,0,3.44],[x+1.54,0,3.44],[x+1.54,15.9,3.44],[x,15.9,3.44]);
    box(frame,x,0,3.43,.018,15.9,.043);
    for (let j=1;j<9;j++) {
      const y=j*15.9/9;
      box('metal:#8a7465',x,y-.056,3.425,.115,.115,.1);
      for (const s of [-1,1]) b.quad(frame,[x-.16,y-s*.14,3.48],[x+.16,y+s*.18,3.48],[x+.16,y+s*.14,3.48],[x-.16,y-s*.18,3.48]);
    }
  }
  b.quad('glass:#c49a78',[.42,0,-3.4],[.42,0,3.44],[.42,15.9,3.44],[.42,15.9,-3.4]);
  for (let i=0;i<5;i++) box(frame,.42,0,-3.4+i*1.71,.05,15.9,.038);
  for (let i=1;i<9;i++) {
    box(frame,-15,i*15.9/9,3.44,30.8,.023,.025);
    box(frame,.42,i*15.9/9,0,.04,.023,6.86);
  }
  lettering(b);
  b.floor('tile:#403741',-5,10,55,28,0);
  box('metal:#4d4647',17,0,-2.36,6.8,4.1,2.08);
  for (const x of [17.6,19.5]) box(seam,x,4.1,-2.66,1.45,2.3,1.45);
  for (let i=0;i<22;i++) box(iron,18.3,.14+i*.124,-1.23,4.2,.06,.22);
  box('glow:#ffeac4',16,2.86,-1.21,.56,.27,.15);
  for (let i=0;i<3;i++) {
    const x=.7+3.9*i;
    box('stone:#6a5850',x,0,4.6,3.87,.45,2.6);
    for (let j=0;j<4;j++) b.ball(j%2?'#182321':'#23291f',x-1.34+.87*j,1.09,4.6+.32*Math.sin(j),.92,1+.54*Math.cos(i+j),1,7);
  }
}
