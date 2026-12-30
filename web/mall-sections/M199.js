export const section = {
  title: 'Malooch · neon food-court counter', fa: 'پیشخوان نئونی ملوچ در فودکورت',
  photos: [
    'https://balad.ir/p/مرکز-خرید-تیراژه-۲-tehran-nei-gorgan_shopping-mall-6IQSwag0LcGhui/gallery',
    'https://cdn.balad.ir/crowd-images/review-photo/50HOUKSXlI5Hma.jpg', // review_photo-166721
    'https://cdn.balad.ir/crowd-images/all/original/2c5b41dd8ee6466ea4bf7b11370934f1-image_picker6f23d6df-d467-4663-a434-7fab5837fe38.jpg', // poi_photo-1728272
    'https://cdn.balad.ir/crowd-images/all/original/74be293092e7416abf1d15bb00d8f9f7-image_picker3f6a5d32-cc24-4338-9df0-c41eb4a9bf6d.jpg', // poi_photo-2442794
  ],
  observed: 'Tirajeh II’s lift directory places the food court on 3. Malooch has an orange Persian logo over ice-blue script, four luminous food drawings, three black pendants, stacked cartons, a steel pass and a round FRIED CHICKEN lightbox overlapping two orange stripes.',
  estimated: 'Front proportions rectified from the counter photo assuming a 1 m worktop. Depth, side returns and table placement are approximate; chairs follow the wider court view. Menu imagery is schematic, small print unreadable. Tenant date unknown.',
  camera: [1.24, 1.65, 4.35], target: [0, 1.93, 0],
};

export function draw(b, sign) {
  const box = b.box.bind(b), rod = b.rod.bind(b), {sin, cos, PI} = Math;
  const black = '#19171c', steel = 'metal:#b9b6aa', silver = 'metal:#e4e0d4', coal = 'metal:#242229';
  const milk = '#f1e4ce', amber = 'glow:#ff5708', gold = 'glow:#ffb459', ice = 'glow:#80c4ff', red = 'glow:#ff5367', mint = 'glow:#45dd98';
  // Court finishes, brown square insets and the narrow polished reveals framing the hatch.
  box('stone:#938579',-.6,-.095,1.2,9.6,.09,7.2);
  for(let i=-9;i<7;i++) for(let j=0;j<8;j++){
    b.floor((i+j)%3 ? 'stone:#dbccb8':'stone:#dfd1c0',i*.6+.3,j*.6+.3,.597,.597,0);
    if((i+2)%4===0 && j%4===0) b.floor('stone:#955e4c',i*.6+.1,j*.6+.1,.194,.194,.002);
  }
  box('plaster:#e7d8c6',-.6,4,1.2,9.6,.12,7.2);
  for(const x of [-4,-2,0,2,4]) for(const z of [.48,2.4,4.2]){
    b.disc(steel,x,z,3.985,.087,.087,.015); b.disc('glow:#fff3ce',x,z,3.98,.074,.074,.008);
  }
  box('tile:#3e3939',-3.54,0,-.17,3.72,4,.26); box('tile:#38333a',2.94,0,-.17,2.52,4,.26);
  box('tile:#393335',-5.31,0,2.37,.18,4,4.86);
  for(const s of [-1,1]){
    box('tile:#909189',1.56*s,0,-1.2,.12,4,2.4);
    box('tile:#40393a',1.59*s,0,.03,.18,4,.1);
    for(const x of [1.504,1.68]) box(silver,x*s,0,.086,.016,4,.019);
  }
  box('plaster:#eee4d9',1.76,0,.01,.14,4,.145);
  for(let i=0;i<4;i++) box(['glow:#3887d7','glow:#6b6bd7','glow:#993174','glow:#cc51a6'][i],1.9,i*.92,.012,.14,.918,.13);
  box('tile:#999987',0,0,-2.36,3,4,.08);
  // Split ribbing and the ochre triangular transom above it.
  box(black,0,2.30,-.24,3,1.45,.52); box('#302830',0,2.32,.04,3,.765,.055);
  box('#833328',0,3.75,-.24,3,.25,.49);
  for(let i=0;i<8;i++){
    const x=-1.5+i*.375; box(coal,x,3.74,.026,.032,.26,.04);
    rod(black,[x,3.75+.24*(i%2),.027],[x+.375,3.99-.24*(i%2),.027],.022,.022,4);
  }
  for(let i=0;i<15;i++) box('metal:#464448',-1.04,3.086+i*.044,.039,.92,.035,.038);
  for(let i=0;i<47;i++) box('#312d36',-.558+i*.04425,3.085,.038,.033,.663,.04);
  // Raised channel letters and bent neon, in a rectified 1200 × 1600 elevation (400 units/m).
  function stroke(col,w,p,z=.082,depth=.025){
    const end=p.length-2, closed=Math.hypot(p[0]-p[end],p[1]-p[end+1])<.01;
    let prev;
    for(let i=0;i<=end;i+=2){
      const a=i?i-2:closed?end-2:0, c=i<end?i+2:closed?2:end;
      const dx=p[c]-p[a], dy=p[c+1]-p[a+1], r=w/(2*Math.hypot(dx,dy));
      const point=(s,d)=>[(p[i]-600-s*dy*r)/400,(1600-p[i+1]-s*dx*r)/400,z-d];
      const q=[point(-1,0),point(1,0),point(-1.16,depth),point(1.16,depth)];
      if(prev){
        b.quad(col,prev[0],prev[1],q[1],q[0]);
        if(depth) for(const j of [0,1]) b.quad(col===amber?'#903117':'#594b43',prev[j],q[j],q[j+2],prev[j+2]);
      }
      prev=q;
    }
  }
  function arc(x,y,r,start=0,span=2*PI,n=28){
    const p=[]; for(let i=0;i<=n;i++){const t=start+span*i/n;p.push(x+r*cos(t),y+r*sin(t));} return p;
  }
  const logo=p=>stroke(amber,18,p,.111,.055);
  logo(arc(741,139,44)); logo([741,183,563,183]); logo([650,183,650,67,638,73]);
  logo([...arc(562,139,44,.94,-2*PI),555,226]);
  logo([400,105,423,106,443,111,459,122,470,140,476,166,476,194]);
  logo(arc(433,186,44,0,-4.78));
  for(const [u,v] of [[459,214],[492,210],[478,242]]) rod(amber,[(u-600)/400,4-v/400,.057],[(u-600)/400,4-v/400,.111],.034,.034,16);
  for(const shift of [0,237]){
    const f=[379,306,383,292,391,281,405,275,420,276,457,289,476,293,488,289,492,282,484,275,474,276,461,285,444,305,411,357,398,372,384,380,372,379,363,373,357,361,357,338];
    stroke(ice,6,f.map((v,i)=>i%2?v:v+shift)); stroke(ice,6,[404+shift,330,449+shift,330]);
  }
  stroke(ice,6,[468,347,457,340,446,345,434,360,432,373,436,379,445,377,458,362,476,343,462,368,463,378,471,380,484,367,511,335,510,329,501,332,500,340,515,358,517,372,513,381,504,385,496,380,495,371,502,370,516,380,531,373,577,311,577,304,570,304,555,319,541,344,536,364,539,374,547,377,560,368]);
  stroke(ice,6,[529,327,604,323]);
  for(const x of [689,727]) stroke(ice,6,[x+12,338,x+4,339,x-9,350,x-18,367,x-17,378,x-9,381,x+2,375,x+14,358,x+17,345,x+12,338]);
  stroke(ice,6,[782,344,770,340,762,342,751,353,747,368,750,376,760,377,778,360,821,306,826,295,822,291,814,295,795,319,778,352,774,371,779,378,789,376,805,361]);
  // Fries, cut pizza, sesame bun and drumstick.
  const neon=(c,...p)=>stroke(c,5.6,p);
  for(const x of [145,1043]) neon(gold,...arc(x,522,94,0,2*PI,40));
  neon(gold,94,519,117,526,146,529,171,526,195,519,181,587,176,591,119,591,114,587,94,519);
  for(let i=0;i<5;i++){const x=107+18*i,h=[474,462,451,468,483][i];neon(gold,x,516,x-10+i*3,h+4,x-5+i*3,h,x+4+i*3,h+3,x+11,515,x,516);}
  neon(gold,...arc(430,538,102,-1.52,-4.88,36),422,553,416,549,435,436);
  neon(gold,446,521,469,409,501,425,528,447,548,472,559,491,446,521);
  neon(red,...arc(430,538,81,-1.83,-4.29)); neon(red,480,431,506,447,524,462,538,482);
  for(const [x,y,r,c] of [[384,555,16,gold],[399,527,9,ice],[414,588,9,ice],[463,573,9,ice],[493,492,9,ice],[486,462,6,red],[373,522,6,red],[433,573,6,red],[466,500,6,red]]) neon(c,...arc(x,y,r,0,2*PI,10));
  for(const [x,y,t] of [[402,491,1.9],[442,593,.1],[480,563,-1.7],[505,482,-1.8]]) neon(mint,...arc(x,y,13,t,2.4,8));
  neon(gold,666,507,668,490,677,475,694,461,719,450,748,444,775,445,802,452,824,465,838,482,844,501,838,510,810,517,770,520,707,518,681,515,666,507);
  for(const [x,y] of [[686,478],[710,469],[721,490],[730,455],[747,477],[770,454],[778,485],[796,466],[818,478]]) neon(gold,...arc(x,y,5.6,0,2*PI,8));
  neon(mint,664,510,654,520,657,529,670,530,682,528,699,537,727,532,751,541,777,531,807,537,825,526,847,525,858,519,853,505);
  neon(red,666,538,662,549,667,561,685,568,714,572,743,571); neon(red,693,544,726,551,763,551,782,544);
  neon(red,778,556,806,552,832,540,843,538,842,554,831,564,807,567);
  neon(gold,740,559,783,583,790,581,809,560); neon(gold,669,569,671,584,681,596,695,601,729,605,790,605,818,600,834,592,843,580,843,566);
  neon(gold,1052,500,1017,506,990,516,977,530,972,546,975,560,986,573,1002,580,1017,577,1032,565,1042,547,1056,506);
  neon(gold,1007,571,1024,555,1035,532); neon(gold,1055,495,1073,478,1072,465,1078,460,1085,463,1087,474,1096,475,1098,483,1093,488,1081,485,1060,502);

  // Ribbed counter, recessed toe and overlapping, edge-lit badge.
  box(black,0,0,-.355,3,.97,.68); box(steel,0,.05,-.012,3,.019,.045);
  for(let i=0;i<72;i++) box('#242128',(i-35.5)/24,.073,.003,.031,.89,.036);
  for(const y of [.205,.66]){box(coal,0,y,.035,3,.092,.032);box(amber,0,y+.016,.053,2.99,.06,.012);}
  box('stone:#363135',0,.96,-.293,3,.054,.824);
  const badge=(col,r,z,d)=>rod(col,[-1,.49,z],[-1,.49,z+d],r,r,64);
  badge('#48201c',.469,.057,.085);badge('glow:#ff7008',.455,.14,.008);
  // Painted block capitals, following the two arcs of the roundel on a 6 × 8 grid.
  const glyph={M:'0800346068',A:'083068 1555',L:'000868',O:'105061675818070110',C:'6150100107185867',H:'0008 0464 6068',
    F:'080060 0454',R:'08005061635404 3468',I:'0060 3038 0868',E:'60000868 0454',D:'08005061675808',K:'0008 600568',N:'08006860'};
  for(const [word,s,k,step] of [['MALOOCH',-1,4.4,.344],['FRIED CHICKEN',1,3.18,.19]]) [...word].forEach((ch,i)=>{
    const a=step*(i-(word.length-1)/2);
    if(glyph[ch]) for(const path of glyph[ch].split(' ')){
      const p=[]; for(let j=0;j<path.length;j+=2){
        const x=k*(path[j]-3),r=147+s*k*(path[j+1]-4);
        p.push(200+x*cos(a)+r*sin(a),1404+s*(r*cos(a)-x*sin(a)));
      }
      stroke('#641a10',k*2.35,p,.151,0);
    }
  });
  stroke('#641a10',9,[133,1367,117,1387,114,1411,124,1429,144,1438,165,1437,196,1424,272,1369,284,1365,288,1372,286,1403,267,1399],.151,0);
  sign(-1.041,.551,.154,.24,.118,'ملوچ','','transparent','#661608');
  sign(-1,.321,.154,.44,.066,'','F A S T  F O O D','transparent','#65170c');

  // Back-bar cold case and three spun pendant shades.
  box('#962728',-1,0,-1.901,.924,2.115,.77);
  box('#242535',-1,0,-1.5,.84,1.9,.05); box('glow:#be2729',-1,1.91,-1.50,.88,.17,.047);
  for(let j=0;j<4;j++){
    const y=.86+j*.255; box(silver,-1,y,-1.39,.836,.018,.225);
    for(let i=0;i<8;i++) b.disc(['#5ab7b2','#ce4657','#86a7c7','#c32a32'][j],-1.355+i*.101,-1.371,y+.018,.042,.042,.185,8);
  }
  for(const x of [-1.42,-.58]) box('glow:#79bdf0',x,.13,-1.265,.019,1.77,.018);
  box('glass:#bdeaff',-1,0,-1.25,.84,1.9,.009);
  box('glow:#ffc891',0,2.38,-1.53,1.71,.015,.083);
  box('metal:#7c7970',.32,1.08,-.846,1.04,.688,.022);
  for(const x of [-.08,.24,.56]) b.disc('glow:#ffbb5f',x,-.561,1.412,.041,.041,.021,10);
  for(const x of [-1.1,-.794,-.488]){
    rod(black,[x,2.3,-.24],[x,1.99,-.24],.005);
    b.lathe(coal,x,-.24,1.84,[[.104,0],[.101,.049],[.082,.088],[.035,.13],[.015,.17],[.014,.194],[0,.194]],16);
    b.disc('glow:#ffca76',x,-.24,1.835,.096,.096,.009);
  }
  // Two-bay pass with sliding glass, heat strips, tray stack and cartons.
  for(const x of [-.3,.77,1.41]) box(steel,x,1.014,-.57,.058,.79,.51);
  for(const y of [1.13,1.46,1.744]) box(steel,.555,y,-.566,1.77,.066,.583);
  for(const y of [1.18,1.36,1.526,1.697]) box(silver,.236,y,-.245-(y-1.18)*.13,1.07,.017,.041);
  box('metal:#938c81',.238,1.181,-.262,1.056,.057,.032);
  for(const x of [1.01,1.19]) b.disc(coal,x,-.62,1.527,.081,.081,.044,12);
  for(const x of [1.24,1.28,1.32]) rod('#b97238',[1.18,1.196,-.71],[x,1.39,-.66],.014,.016,5);
  for(const y of [1.438,1.723]) box('glow:#ffd89a',.546,y,-.447,1.67,.019,.039);
  for(const x of [-.29,.243,.776]) rod(silver,[x,1.19,-.245],[x,1.74,-.314],.011);
  b.quad('glass:#caecea',[-.29,1.19,-.246],[.776,1.19,-.246],[.776,1.74,-.315],[-.29,1.74,-.315]);
  for(let i=0;i<5;i++) box('#a33c23',.307,1.014+.022*i,-.445,.59,.019,.298);
  for(let i=0;i<5;i++) for(let j=0;j<(i?6:3);j++){
    const x=-.318+i*.231+(j%3)*.004,y=1.81+j*.055;
    box('#cfba98',x,y,-.519,.228,.052,.282); box('#8b4936',x-.053,y+.01,-.376,.051,.028,.004);
  }
  // Cyan digital menu: small dark lines grouped around dish thumbnails.
  box(coal,1.012,1.759,-.029,.938,.545,.064);
  box('glow:#428eba',1.012,1.773,.007,.906,.51,.009);
  for(let i=0;i<3;i++) for(let j=0;j<13;j++){
    const w=.207-.023*((i+3*j)%4);
    box('#30536a',.819+i*.29-w/2,1.79+.036*j,.014,w,.004,.003);
    box('#386281',.592+i*.29,1.79+.036*j,.014,.025,.006,.003);
  }
  for(const [x,y] of [[.64,2.153],[.808,2.23],[1.09,2.22],[1.31,2.04],[1.306,2.23],[1.06,1.902],[.693,1.871]]){
    rod('#314650',[x,y,.017],[x,y,.022],.055,.055,12); rod('#f6cb78',[x,y,.023],[x,y,.025],.045,.045,10);
    for(let j=0;j<5;j++) box(j%2?'#689551':'#9f4f29',x+.028*sin(2.5*j),y+.025*cos(2.5*j)-.008,.027,.014,.017,.003);
  }
  // Till and countertop objects.
  box(black,-.663,1.014,-.029,.25,.023,.173);rod(steel,[-.663,1.03,-.029],[-.663,1.242,-.084],.049);
  box(black,-.663,1.151,-.085,.446,.238,.053);box(coal,-.663,1.185,-.053,.245,.144,.016);
  box(black,-1.207,1.014,-.034,.374,.457,.049);box('#abd5d8',-1.207,1.029,-.006,.348,.425,.012);
  for(let i=0;i<7;i++) box(i?'#63868c':'#aa5143',-1.18,1.405-.04*i,.003,.207,.01,.004);
  for(let i=0;i<4;i++) box(milk,-.348,1.014+.009*i,.031,.164,.008,.113);
  box('#af391e',.273,1.014,-.03,.451,.026,.265);box(milk,.273,1.041,-.03,.415,.003,.225);
  b.disc('#307950',.127,-.041,1.044,.033,.033,.08,9);
  b.lathe(milk,1.434,-.15,1.014,[[.045,0],[.045,.24],[.021,.285],[.021,.31],[0,.31]],10);
  b.lathe('#9c2434',1.316,-.076,1.014,[[.08,0],[.08,.015],[.023,.047],[.021,.39],[.041,.43]],12);
  for(let i=0;i<9;i++){
    const x=1.32+.116*sin(i*2.4),y=1.606+.08*cos(i*3.4),z=-.09+.095*cos(i*2.4);
    rod('#615937',[1.316,1.39,-.076],[x,y,z],.005,.003,5);b.ball(i%2?'#c2984e':'#8c6241',x,y,z,.033,.053,.032,6);
  }
  // Stainless swing bin and café tables with continuous loop chair backs.
  b.lathe(steel,-1.967,.246,0,[[.172,.023],[.179,.6],[.164,.62],[.154,.58],[.154,.46],[0,.46]],24);
  for(const y of [.012,.579]) b.disc(black,-1.967,.246,y,.185,.185,.035,24);
  rod(coal,[-1.967,.744,.115],[-1.967,.766,.139],.174,.174,24);
  for(const [x,z,c] of [[-1.94,2.15,'#edc029'],[2.26,2.12,milk]]){
    box(silver,x,.006,z,.48,.034,.46); b.disc(steel,x,z,.04,.052,.052,.66);
    box('stone:#ecdfca',x,.7,z,.88,.06,.76);
    for(const s of [-1,1]){
      const pt=(a,h,d)=>[x+a,h,z+s*(.555+d)];
      b.disc(c,x,z+s*.555,.428,.228,.207,.036);
      for(const a of [-1,1]) for(const d of [-1,1]) rod(c,pt(.204*a,.006,.19*d),pt(.14*a,.439,.138*d),.011,.019,6);
      for(const arch of [0,1]){
        let last=pt(-.19,.45,.096);
        for(let i=0;i<=14;i++){
          const t=i*PI/14,u=-cos(t),p=pt(u*(arch ? .176 : .237),.677+.172*sin(t)-arch*.052,.207-u*u*(arch ? .017 : .143));
          rod(c,last,p,.014,.014,6);last=p;
        }
        rod(c,last,pt(.19,.45,.096),.014,.014,6);
      }
    }
  }
}
