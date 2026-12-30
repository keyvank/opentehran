// Herma, 190 Karim Khan. Table centres, length, sides with chairs (clockwise from the near side).
const tables = [
  [-2.96,-5.51,.71,'012'], [-2.96,-7.41,.7,'012'], [-1.34,-7.41,.7,'0123'],
  [1.32,-5.48,.72,'0123'], [1.32,-7.33,.72,'0123'], [-3.23,-9.53,.68,'012'],
  [-1.62,-9.49,.72,'0123'], [1.17,-9.48,1.42,'0123'], [-1.99,-11.6,1.42,'0123'],
  [.94,-11.63,.69,'0123'], [-2.55,-13.65,.71,'0123'], [.4,-13.67,.71,'0123'],
];
const shades = [[-1.94,-8.51,1.42], [1.71,-8.46,1.41], [-1.96,-12.65,1.36], [1.62,-12.65,1.34]];
const posts = [[.49,-6.14],[.36,-10.51],[-.18,-14.4]];
export const venue = {
  name: 'Herma Cafe & Restaurant', fa: 'کافه رستوران هرما',
  photos: ['https://www.cafeyab.com/guide/herma-cafe-restaurant'], // 1--638 frontage, 2--640 court; 3--504 chair/table 2, 4--437 drink
  observed: 'CafeYab: کافه رستوران هرما, no. 190 on the Karim Khan service road between Gharani and Iranshahr, Tehran. HERMA / کافه هرما bean roundel, carved scarlet double door, tied silver curtains, black panel work and lettered glazing. Garden with perforated armchairs, olive parasols, grey paving bands, red roof and slatted wood bar.',
  estimated: '2022 listing; map pin ~62 m SW of roster, name and address fit (192 is next door). Width beyond photo at right, heights and court depth estimated. Left gate shown open as access; link and shallow enclosed front room inferred, rear seating compressed.',
  width: 8.6, depth: 15, entry: -3.48, eye: [-1.18,4.27,.14], aim: [-.66,-.81],
  solids: [[0,-14.94,4.3,.06],[-4.24,-7.5,.06,7.5],[4.24,-7.5,.06,7.5],
    [.9,-1.91,3.4,1.41],[-2.68,-.8,.22,.11],[-4.12,-1.47,.055,.68],[-2.32,-.27,.32,.25],
    [3.65,-9.12,.55,5.8],[-3.94,-6.63,.28,2.02],[2.85,-5.61,.26,1.09],[2.67,-7.55,.37,.73],[2.88,-9.5,.22,1.16],
    ...tables.map(([x,z,w]) => [x,z,w/2+.39,.74]), ...shades.map(([x,z]) => [x,z,.24,.24]),
    ...posts.map(([x,z]) => [x,z,.08,.08])],
};

const { sin, cos, PI, sqrt } = Math, both = [-1,1];
const iron = 'metal:#222327', coal = 'wood:#38393e', black = '#14151a', edge = '#5c5b5e';
const red = 'wood:#c32b30', lip = 'wood:#dd443b', gold = 'metal:#edbe78', milk = 'plaster:#e4e0d5';
const glass = 'glass:#687583', oak = 'wood:#a66841', light = 'glow:#ffdf99';

// Coordinates on the rectified shopfront, 210 drawing units/m; origin at the meeting stiles.
function frontage(b, sign) {
  const P = (x,y,z) => [-.74+x/210,.065+y/210,-.87+z/210];
  const panel = (k,x,y,w,h,z,t=6) => b.box(k,...P(x,y,z-t/2),w/210,h/210,t/210);
  const line = (k,z,t,xy) => {
    for (let i=2;i<xy.length;i+=2) {
      const x=xy[i-2], y=xy[i-1], a=xy[i], c=xy[i+1], r=t/2/Math.hypot(a-x,c-y);
      const u=(y-c)*r, v=(a-x)*r;
      b.quad(k,P(x+u-v,y+v+u,z),P(a+u+v,c+v-u,z),P(a-u+v,c-v-u,z),P(x-u-v,y-v+u,z));
    }
  };
  const frame = (k,x,y,w,h,t,z) => {
    for (const s of both) {
      panel(k,x+s*(w-t)/2,y+t,t,h-2*t,z,t);
      panel(k,x,y+(s>0?h-t:0),w,t,z,t);
    }
  };
  // Multi-stage fascia, with three alternating shadow courses above the recessed sign board.
  panel(coal,345,648,1424,249,85,134);
  for (const [x,w] of [[-315,61],[345,1186],[1005,61]]) {
    frame(black,x,677,w,198,13,91); frame(edge,x,680,w-6,192,5,96);
  }
  for (let i=0;i<3;i++) {
    panel(iron,345,897+i*26,1424,26,88+14*i,132+i*14);
    panel(edge,345,911+i*26,1424,5,96+14*i,11);
  }
  // Enamel medallion. The bean, arched HERMA and کافه هرما follow the sign's linework.
  const ink='#574955', rose='glow:#f5e8ed', cy=778;
  b.rod(iron,P(0,cy,85),P(0,cy,104),.39,.38,48);
  for (const [r,R,k] of [[0,80,rose],[74,75.5,ink],[71,72,ink],[47,48.5,ink],[44,45,ink]]) {
    const at=(d,i)=>P(d*cos(i*PI/28),cy+d*sin(i*PI/28),k===rose?104:105);
    for(let i=0;i<56;i++) b.quad(k,at(r,i),at(R,i),at(R,i+1),at(r,i+1));
  }
  const logo=(coords,t=1.6)=>line(ink,106,t,coords.map((v,i)=>i%2?cy+(281-v)*.34:(v-322)*.29));
  for(const s of both) {
    for(const dy of [-3,3]) line(ink,106,1.2,[48*s,cy+dy,71*s,cy+dy]);
    logo([365,195,350,192,326,195,297,206,269,225,247,249,234,276,231,300,235,327,244,346,256,355,276,346,295,330,307,312,312,288,314,265,321,242,338,217,365,195].map((v,i)=>s<0?(i%2?562:644)-v:v),1.9);
  }
  for (const arc of [
    [146,158,179,187,172,198],[171,135,168,143,199,170],[162,171,184,150],[217,114,234,151,265,138,261,131],[214,114,243,101,246,107],[227,130,248,120],
    [301,121,301,82,321,83,330,90,329,97,320,102,301,102],[317,102,327,107,333,126,342,125],[295,121,308,121],
    [366,99,373,96,384,100,374,137],[384,100,398,129,427,113,415,146,423,151],
    [447,160,452,166,465,164,481,151,492,147,505,159,477,187],[464,163,484,178],
    [180,374,145,392,148,404,166,414,190,424,194,435,178,432,171,425,179,418],[201,456,215,461,236,438,232,452,254,459,258,452,265,449,260,457,303,473,279,448,271,463],
    [369,467,356,458,362,452,376,450,382,459,397,462,408,456,406,447,419,439,435,446,411,455],[405,427,409,426],[437,403,457,428,472,430,503,409,508,391,475,409,470,386,456,382,451,392]
  ]) logo(arc);

  panel(coal,345,560,1424,88,10,40);
  panel('stone:#39373b',345,-13.65,1424,13.65,65,123);
  panel(edge,345,-4,1424,4,66,9);
  for (const s of both) {
    // Narrow sidelights with two ties in each beaded curtain.
    panel(glass,s*195,100,118,460,-2,2);
    panel(coal,s*195,0,118,100,9,24); frame(black,s*195,6,108,88,6,12);
    panel(coal,s*130.5,0,11,560,12,23);
    panel(red,s*128,0,6,467,14,6);
    panel(coal,s*310,0,112,560,10,34);
    frame(iron,s*314,5,66,632,8,19); frame(edge,s*314,10,56,622,2,21);
    for(let i=-13;i<14;i++) {
      const fold=(y,w,j)=>P(195*s+w*(i+j)/27,y,-10-2*(i%2));
      for (const [y,w,Y,W] of [[101,39,207,9],[207,9,405,7],[405,7,560,99]])
        b.quad(i%3?'#928a83':'#c3bab0',fold(y,w,0),fold(y,w,.71),fold(Y,W,.71),fold(Y,W,0));
    }
    // Downlights, tapered hexagonal lanterns and brackets.
    b.disc(light,-.74+.39*s,-.62,3.144,.049,.049,.009,12);
    const [x,y,z]=P(314*s,511,44);
    panel(iron,s*314,553,12,6,44,28);
    b.lathe(iron,x,z,y,[[0,0],[.01,.04],[.068,.064],[.063,.078]],6);
    b.lathe(glass,x,z,y,[[.063,.078],[.063,.365]],6);
    b.lathe(iron,x,z,y,[[.063,.365],[.077,.38],[.014,.429],[0,.471]],6);
    for(let k=0;k<6;k++){
      const t=k*PI/3;
      b.rod(edge,[x+.066*cos(t),y+.076,z+.066*sin(t)],[x+.066*cos(t),y+.363,z+.066*sin(t)],.006,.006,4);
    }
    b.box(light,x,y+.095,z,.014,.235,.014);
    panel('#9b9285',s*264,585,22,15,34,8); panel(black,s*257,588,4,5,35,3);

    // Paired glazed leaves, stepped tracery, half-round bars and quadrant crown lights.
    panel('glass:#62585a',s*61,2,123,500,0,3);
    for(const [y,h] of [[1,61],[157,43],[377,43]]) panel(red,s*63,y,124,h,10,17);
    for(const [x,w] of [[17.5,33],[105,40]]) for(const [y,h] of [[62,95],[200,177]]) panel(red,s*x,y,w,h,10,15);
    for(const [y,h] of [[47,120],[186,204]]) {
      frame('#881d21',s*60,y,79,h,4,12); frame(lip,s*60,y+2,76,h-3,3,14);
    }
    for(const [y,v] of [[157,-1],[377,-1],[200,1]]) {
      const step=[60*s,y,60*s,y+32*v,76*s,y+48*v,76*s,y+58*v,87*s,y+58*v];
      line(red,7,7,step);
      if(v<0) panel(red,47*s,y-23,27,7,8,8);
    }
    panel(red,76*s,272,18,8,8,8);
    for(let i=0;i<16;i++){
      const pt=(j,r)=>P(s*(34+sin(j*PI/16)*r),276+r*cos(j*PI/16),9);
      b.quad(red,pt(i,25),pt(i,33),pt(i+1,33),pt(i+1,25));
    }
    const crown=x=>426+sqrt(135**2-x*x), fan=x=>420+sqrt(85**2-x*x);
    for(const [start,end] of [[0,34],[34,85],[85,125]]) for(let i=0;i<10;i++){
      const a=start+i*(end-start)/10, c=a+(end-start)/10;
      const band=(k,d,f,g)=>b.quad(k,P(a*s,f(a),d),P(c*s,f(c),d),P(c*s,g(c),d),P(a*s,g(a),d));
      band(coal,9,crown,()=>561); band(red,10,start===34?fan:()=>420,crown);
      band('#90191b',11,x=>crown(x)-16,crown); band(lip,13,x=>crown(x)-8,crown);
      band('#ffbe76',14,x=>crown(x)-2,crown);
    }
    const arc=[21*s,517,21*s,407,97*s,407,97*s,420];
    for(let i=1;i<=16;i++) arc.push(s*97*cos(i*.084),420+97*sin(i*.084));
    line('#871d21',12,5,arc); line(lip,13,2.6,arc);
    const [u,h,v]=P(s*10,180,25);
    b.lathe(gold,u,v,h,[[0,0],[.013,.028],[.009,.063],[.019,.091],[.009,.109],[.009,.29],[.02,.315],[.009,.33],[.012,.369],[0,.4]],8);
    for(const y of [195,246]) b.rod(gold,P(s*10,y,10),P(s*10,y,25),.01,.011,6);
  }
  panel(gold,0,1,1.7,555,11,3);
  b.ball(gold,...P(8,171,11),.022,.022,.008,7);
  panel(edge,314,406,54,76,45,32);
  b.quad('#e1ddd2',P(306,433,46),P(324,433,46),P(315,449,46),P(314,449,46));
  for(const x of [-354,313]) panel('#777272',x,1,5,x<0?645:405,25,5);
  b.ball('#c5b69d',...P(-343,313,28),.061,.061,.025,7);
  sign(...P(-238,119,6),.105,.121,'Snapp!','Food','#c72a89','#ffffff');
  // Neighbouring pane. Set the observed small vinyl in strokes so the line breaks and offsets survive.
  panel(coal,711,0,692,100,9,23); frame(black,710,6,675,88,6,13);
  panel(glass,711,100,692,460,-1,2);
  for(const x of [536,870,1035]) panel(coal,x,100,x===1035?44:9,460,8,19);
  const letters={
    a:'4434140301103041 4440',b:'0600 0314344341301001',c:'441403011040',d:'4640 4334140301103041',e:'401001031434434202',
    g:'443414030110304144',h:'0600 0314344340',i:'0400 0605',l:'0600',m:'0004142320 23344340',n:'0004344340',
    o:'140301103041433414',p:'00043443413000',r:'0004 031434',s:'4414031232413000',t:'262140 0444',u:'040110304144',
    v:'042044',x:'0044 0440',y:'042044',z:'04440040',
  };
  ['amazingly','delicious','unbelievably','healthy','exceptionally','easy','better','meals','bydesign'].forEach((word,j)=>{
    const y=441-26*j, size=word.length>10?1.12:1.41, left=416-word.length*3*size+(j%2?7:-5);
    for(let i=0;i<word.length;i++) {
      const l=word[i], x=left+i*size*6;
      for(const path of letters[l].split(' ')) line('#fff9ec',4,1.85,[...path].map((n,k)=>k%2?y+Number(n)*1.8:x+Number(n)*size));
      if(l==='y'||l==='g') line('#fff9ec',4,1.5,[x+3,y,x+2,y-2]);
    }
    line('#fff9ec',4,2,[377+j%2*14,y+16,429+j%2*8,y+16]);
    line('#fff9ec',4,3.8,[429+j%2*8,y+16,433+j%2*8,y+16]);
  });
}

function threshold(b,sign) {
  // Left iron wicket, brass bead, spike rail and the opening back into the garden.
  b.box(coal,-2.69,0,-.8,.4,2.38,.075);
  b.box(iron,-4.12,0,-1.47,.085,2.38,1.36);
  for (const x of [-2.86,-2.52]) b.box(edge,x,.03,-.75,.024,2.31,.026);
  for (const z of [-2.09,-.85]) b.box(coal,-4.075,.03,z,.023,2.31,.03);
  for (const y of [.04,.77,2.32]) {
    b.box(edge,-2.69,y,-.747,.33,.021,.022);
    b.box(coal,-4.075,y,-1.47,.025,.023,1.21);
  }
  b.box('metal:#9d896b',-3.34,2.38,-.79,1.72,.05,.083);
  b.box(edge,-3.34,2.97,-.79,1.72,.021,.022);
  for(let i=0;i<17;i++) b.rod(edge,[-4.15+.1*i,2.41,-.79],[-4.15+.1*i,3.04,-.79],.012,.006,4);
  // Paver inlays and folding chalk sign alongside the low stone threshold.
  for(let j=0;j<5;j++) for(let i=0;i<29;i++) {
    const n=i+29*j, x=(i-14)*.29+.14*(j%2)-.07;
    b.floor(n%35===3?'#edc764':n%44===2?'#b58e85':n%25===9?'#9ca8a7':'#bcb5a9',x,-.06-.123*j,.283,.116,.003);
  }
  const wood='wood:#d7ad75', a=-2.31;
  for(const s of both) {
    const at=(d,h)=>[a+d,h,-.285+s*.25*(.97-h)];
    for(const d of [-.214,.214]) b.rod(wood,at(d,0),at(d,.97),.019,.019,4);
    b.quad(s>0?coal:oak,at(-.21,.2),at(.21,.2),at(.21,.96),at(-.21,.96));
    for(const h of [.2,.96]) b.rod(wood,at(-.22,h),at(.22,h),.017,.017,4);
  }
  for(const [h,text] of [[.76,'کافه'],[.43,'هرما']]) sign(a,h,-.247+.25*(.97-h),.373,.255,text,'','transparent','#f2e4ca');
  // Muted lobby behind the photographed glazing and dark left return.
  b.box('plaster:#322b28',.9,0,-3.25,6.8,4.27,.14);
  b.box('plaster:#45372c',-2.42,0,-1.98,.14,4.27,2.31);
  b.box('plaster:#45372c',4.156,0,-1.99,.052,3.17,2.33);
  b.floor('stone:#403832',.9,-2.06,6.62,2.33,.005);
  b.box(iron,.9,3.12,-2.07,6.77,1.14,2.36);
  for(const x of [-1.56,1.07,3.42]) {
    b.rod(iron,[x,2.12,-3.2],[x,2.12,-2.91],.026);
    b.lathe(iron,x,-2.91,2,[[.14,0],[.062,.115],[.042,.149]],9);
    b.ball(light,x,1.988,-2.91,.039,.037,.039,6);
  }
}

// The black chairs have a hollow, arched back and chevron/leaf perforations on both surfaces.
function chair(b,x,z,side) {
  const u=sin(side*PI/2), v=cos(side*PI/2);
  const p=(a,h,c)=>[x+a*v+c*u,h,z-a*u+c*v];
  const tube=(a,c,r=.013)=>b.rod(iron,a,c,r,r,4);
  for(const s of both) {
    tube(p(.212*s,0,-.217),p(.19*s,.46,-.17));
    tube(p(.22*s,0,.224),p(.193*s,.838,.191));
    tube(p(.193*s,.46,-.17),p(.225*s,.64,-.136),.011);
    tube(p(.225*s,.64,-.136),p(.196*s,.65,.19),.011);
  }
  for(const back of [0,1]) {
    const surface=(a,h)=>back?p(.199*a,.697+h*(.182-.032*a*a),.226-.035*a*a):p(.195*a,.454,(h-.5)*.371);
    const leaf=(a,l,c,r,H)=>b.quad(iron,surface(a,l),surface(c,r),surface(c,r+H),surface(a,l+H));
    const n=back?6:4;
    for(const s of both) leaf(s,0,.94*s,0,1);
    if(!back) { leaf(-1,0,1,0,.096); leaf(-1,.916,1,.916,.084); }
    for(let i=0;i<n;i++) {
      const a=i*2/n-1,c=a+2/n;
      if(back) { leaf(a,0,c,0,.095); leaf(a,.88,c,.88,.12); }
      if(i%2) leaf(a-.029,.086,a+.029,.086,.838);
      for (const h of [.16,.42,.69]) {
        const slope=(i%2?.073:-.073);
        leaf(a,h+slope,c,h-slope,.138);
      }
    }
  }
}

function seating(b) {
  for (const [x,z,w,sides] of tables) {
    b.box(iron,x,.713,z,w,.04,.706);
    b.floor('#171922',x,z,w-.016,.694,.755);
    for (const i of both) for(const j of both)
      b.box(iron,x+i*(w/2-.039),0,z+.31*j,.029,.715,.029);
    for(const s of sides) {
      const a=Number(s);
      if(a%2) chair(b,x+(w/2+.188)*(2-a),z,a);
      else for(const i of w>1?[-.353,.353]:[0]) chair(b,x+i,z+.535*(1-a),a);
    }
  }
  for (const z of [-7.19,-7.95]) chair(b,2.67,z,1);
  for (const [x,z,r] of shades) {
    b.box(iron,x,.009,z,.51,.092,.51);
    b.rod(oak,[x,.075,z],[x,2.8,z],.032,.024,8);
    b.rod(iron,[x,.095,z],[x,.48,z],.041,.039,6);
    const cap=(j,R,h)=>[x+R*cos(j*PI/4),h,z+R*sin(j*PI/4)];
    for(let j=0;j<8;j++){
      const k=z<-11?'fabric:#ada653':x>0?'fabric:#d6ca59':'fabric:#aca54e';
      b.quad(k,cap(j,.09,2.72),cap(j+1,.09,2.72),cap(j+1,r,2.27),cap(j,r,2.27));
      b.rod(oak,[x,2.66,z],cap(j,r,2.26),.017,.011,4);
      b.rod(oak,[x,2.13,z],cap(j,.59*r,2.41),.015,.009,4);
    }
    b.lathe('fabric:#989247',x,z,2.65,[[.2,0],[.11,.095],[.02,.108]],8);
  }
}

function court(b) {
  const stripe='stone:#938f89';
  for(let i=0;i<7;i++) b.floor(stripe,-3.69+1.11*i,-9.1,.114,11.56,.002);
  for(let i=0;i<11;i++) b.floor(stripe,-.544,-4.05-1.065*i,7.27,.11,.0035);
  b.floor(iron,-.29,-10.22,.13,9.21,.006);
  for(let i=0;i<178;i++) b.floor('#ada392',-.29,-5.65-i*.051,.118,.035,.008);
  for(const [x,z] of posts) {
    b.box(iron,x,0,z,.103,.58,.103);
    b.box('glass:#c7c5b7',x,.58,z,.093,.173,.093);
    b.box(light,x,.58,z,.026,.13,.026);
    b.box(iron,x,.75,z,.135,.022,.135);
  }
  // Low red lean-to down the right, two gridded doors, a service opening and folding ledge.
  b.box(milk,3.69,0,-9.07,1.18,2.52,11.6);
  const roof='tile:#b24735';
  b.quad(roof,[2.78,2.54,-3.29],[4.3,2.96,-3.29],[4.3,2.96,-14.88],[2.78,2.54,-14.88]);
  b.box('#873227',2.815,2.465,-9.07,.071,.085,11.61);
  for(let i=0;i<62;i++) b.rod(roof,[2.78,2.54,-3.34-i*.188],[4.27,2.95,-3.34-i*.188],.025,.021,4);
  for(const z of [-13.94,-12]) {
    b.box('#372d2b',3.08,.015,z,.058,2.17,.862);
    for(let i=0;i<9;i++) for(let j=0;j<3;j++)
      b.quad((i+j)%3?'#725448':'#af9072',[3.048,.15+.223*i,z-.24+.24*j],[3.048,.21+.223*i,z-.30+.24*j],
        [3.048,.27+.223*i,z-.24+.24*j],[3.048,.21+.223*i,z-.18+.24*j]);
  }
  b.box(edge,3.088,1.5,-11.07,.043,.6,.81);
  b.box('#231e1a',3.08,.02,-9.5,.072,2.41,2.25);
  b.box('wood:#6e3d25',2.93,0,-9.5,.298,.99,2.23);
  for(let i=0;i<31;i++) b.box(oak,2.768,.015,-10.567+.071*i,.047,.95,.043);
  b.box(oak,2.907,.979,-9.5,.478,.071,2.32);
  b.box('#492d21',3.019,1.39,-9.49,.118,.051,2.211);
  for(let i=0;i<8;i++) b.lathe(i%3?'#473c31':'#2e4233',2.998,-10.31+i*.113,1.44,[[.04,0],[.04,.168],[.017,.202],[.014,.27]],5);
  b.box(oak,3.08,1.596,-7.36,.077,.37,1.816);
  b.box(oak,2.91,1.011,-7.36,.364,.044,1.816);
  for(const z of [-8.19,-6.53]) b.rod(iron,[3.04,1.72,z],[2.73,1.05,z],.007);
  b.box(iron,3.035,1.97,-7.43,.094,.36,.19);
  b.disc(light,2.973,-7.43,1.904,.048,.048,.11,8);
  b.box(black,3.09,0,-5.385,.062,2.4,2.03);
  for(let i=0;i<=7;i++) b.box('#9b9b93',2.976,.05,-6.34+.271*i,.042,2.34,.035);
  for(let i=0;i<=8;i++) b.box('#aaa89c',2.944,.086+.279*i,-5.402,.048,.025,1.97);
}

function garden(b) {
  const greens=['#678240','#9caa4e','#53733b','#425e34','#64814b'];
  const leaves=(x,y,z,n,r,h)=>{
    for(let i=0;i<n;i++){
      const a=i*2.4, u=r*cos(a), v=r*sin(a), Y=y+h*i/n;
      b.quad(greens[i%5],[x,Y,z],[x+.48*u-.2*v,Y+.085,z+.48*v+.2*u],
        [x+u,Y+.04+.09*sin(i),z+v],[x+.57*u+.19*v,Y+.08,z+.57*v-.19*u]);
    }
  };
  // Small pots clipped onto alternate bars, taller bamboo in front of the grille.
  for(let i=0;i<9;i++){
    const z=-6.18+.32*(i%5), y=i<5?2.068:1.55;
    b.lathe(oak,2.903,z,y,[[.044,0],[.061,.093],[.066,.099]],6);
    leaves(2.903,y+.08,z,9,.108,.12);
  }
  b.box(iron,2.79,0,-5.45,.318,.175,1.94);
  for(let i=0;i<12;i++){
    const z=-6.31+i*.155, h=1.3+.36*cos(i*4);
    b.rod('#799141',[2.77,.16,z],[2.74,h,z],.012,.006,4);
    leaves(2.75,.22,z,22,.174,h-.22);
  }
  b.floor('#706653',-3.961,-6.63,.428,4.04,.005);
  b.box('stone:#938f89',-3.695,0,-6.63,.094,.061,4.04);
  for(let i=0;i<17;i++) {
    const z=-4.78-i*.23, y=.108+.096*sin(2.9*i);
    leaves(-3.976,y*.35,z,12,.177,.04+y);
    if(i%3===0) b.ball(i%2?'#e1ded3':'#ab3537',-3.996,y+.109,z,.037,.027,.039,5);
  }
  for(let i=0;i<6;i++) {
    const z=-8.98-i*.958;
    b.box(iron,-4.122,0,z,.04,2.78,.057);
    const h=i%3===0?2.32:.55;
    b.rod('#516336',[-3.992,0,z],[-3.992,h,z],.017,.006,4);
    leaves(-3.992,.018,z,23,.167,h);
  }
  for(const x of [-3.1,-.92,2.65]) {
    b.rod('#516336',[x,0,-14.63],[x,1.74,-14.63],.017,.006,4);
    leaves(x,.055,-14.63,31,.224,1.74);
  }
}

export function draw(b,sign) {
  b.box('concrete:#d2cabc',0,-.18,-7.5,8.6,.18,15);
  b.box(milk,0,0,-14.94,8.6,4.08,.12);
  b.box(milk,-4.24,0,-7.73,.12,4.25,14.3);
  b.box(milk,4.24,0,-1.96,.12,4.25,2.72);
  b.box(milk,4.24,0,-9.1,.12,2.94,11.56);
  frontage(b,sign);
  threshold(b,sign);
  court(b);
  garden(b);
  seating(b);
}
