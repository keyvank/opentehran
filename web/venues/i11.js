// OSM 7773625487 gives No. 7, outdoor seating and @gonbadhostel; 7774352489
// gives the hostel's alley and phone. The same number is on Balad at the gate.
export const venue = {
  name: 'Gonbad Cafe', fa: 'کافه گنبد',
  photos: [
    'https://balad.ir/p/1S8vAnaGW8NaTz/gallery', // Laleh, poi_photo-1305541, gate into court
    'https://www.eghamat24.com/TehranStays/ToranjStay.html', // Tehran-Toranj-1,20,19 court + balconies; 15,17 entry
  ],
  observed: 'Gonbad Hostel courtyard at 7 Baqeri Qasr Dashti, Iranshahr. Laleh listing matches the hostel phone and café pin within 2 m. Toranj at the same address shows the identical asymmetric window grids and balcony screens in daylight. Stone paving, blue basin, four bright openwork chairs by the sliding entrance, pots, bulbs and ribbed balcony skirts.',
  estimated: 'Later views (2022–23, under other lodging names) document the building, not the original 2020 café fit-out. Model follows the daylight court and visible lobby. Café name on the blown-out gate lightbox is inferred. Court length, gate returns, lobby depth and hidden parts of balcony screens estimated; rooms beyond omitted.',
  width: 11.4, depth: 13.6, entry: 1.06,
  eye: [1.14,-.65,.18], aim: [-.47,-7.55],
  solids: [
    [-5.6,-6.8,.1,6.8],[5.6,-6.8,.1,6.8],[0,-13.5,5.5,.1],
    [-3.09,-.11,2.61,.11],[4.15,-.11,1.55,.11],[-4.8,-3.13,.7,2.29],
    [-4.58,-6.48,.9,.95],[-4.66,-7.58,.84,.12],[1.51,-7.58,3.99,.12],
    [-.18,-7.3,2.02,.18],[5.25,-6.96,.25,.5],[-1.42,-10.51,.1,2.91],
    [-4.68,-8.84,.44,1.19],[-4.61,-10.94,.85,.85],[-3.51,-12.58,1.96,.82],
  ],
};

export function draw(b, sign) {
  const {sin,cos,PI} = Math, box = (...args) => b.box(...args);
  const iron = 'metal:#1b1b20', ink = 'tile:#292b3b', silver = 'metal:#c6c5bd';
  const wall = 'plaster:#e6e3dd', glass = 'glass:#a8bec1', walnut = 'wood:#955d3f';
  const rod = (k,a,c,r,t=r,n=5) => b.rod(k,a,c,r,t,n);
  const line = (k,a,c,r) => rod(k,a,c,r,r,4);

  // Pale crazy paving, interrupted by the little rectangular mosaic basin.
  box('concrete:#978e85',0,-.32,-6.8,11.4,.155,13.6);
  for (const [x,z,w,d] of [[.76,-3.8,9.88,7.6],[-5.32,-3.8,.76,7.6],[-4.56,-.95,.76,1.9],[-4.56,-6.08,.76,3.04]])
    box('stone:#a59b93',x,-.165,z,w,.154,d);
  box('stone:#dfd3bf',0,-.165,-10.6,11.4,.165,6);
  const stone = ['d5c9b9','c4bcb6','d7cfc2','c1b4a7','dfd6ce','b7b0aa','c0a789','d0c6be'];
  const corner = (i,j) => [-5.7+i*.38+(!i||i===30||i===2||i===4?0:.098*sin(i*31.7+j*7.9)),
    -j*.38+(!j||j===20||j===5||j===12?0:.095*cos(i*4.6+j*8.46))];
  for (let i=0;i<30;i++) for (let j=0;j<20;j++) {
    if (i>=2 && i<4 && j>=5 && j<12) continue;
    const p = [corner(i,j),corner(i,j+1),corner(i+1,j+1),corner(i+1,j)];
    const tile = (q,n) => b.quad('stone:#'+stone[n%8],...q.map(([x,z]) =>
      [.979*x+.021*(-5.51+i*.38),0,.979*z-.021*(j+.5)*.38]));
    const m = (i*37+j*17+i*j*3)%83;
    if (m%3) tile(p,m);
    else {
      if (m%2) p.push(p.shift());
      const mid = (a,c,t) => a.map((v,k) => v+(c[k]-v)*t);
      const s = mid(p[0],p[1],.26), t = mid(p[2],p[3],.38);
      tile([p[0],s,t,p[3]],m); tile([s,p[1],p[2],t],m+3);
    }
  }
  const blue = 'tile:#528db7';
  box(blue,-4.56,-.165,-3.23,.76,.02,2.66);
  for (const q of [-1,1]) {
    box(blue,-4.56+q*.354,-.145,-3.23,.052,.17,2.66);
    box(blue,-4.56,-.145,-3.23+q*1.299,.656,.17,.062);
    box(wall,5.6*q,0,-3.79,.2,2.28,7.58); box(silver,5.6*q,2.28,-3.79,.2,.05,7.58);
    box(wall,5.6*q,0,-10.55,.2,8.52,6.1);
    box(ink,5.53*q,2.52,-6.92,.34,6.21,1.46);
  }
  for (let j=0;j<40;j++) for (let i=0;i<10;i++)
    b.floor(['#5683a6','#a0becd','#21588d','#b2d1e1','#477eb5'][(3*i+7*j+i*j)%5],-4.852+i*.065,-1.99-j*.064,.06,.059,-.142);
  box(wall,0,0,-13.5,11,8.52,.2);

  // Street view through the high iron gate. Narrow projecting round light next to the box.
  for (const [x,w] of [[-3.09,5.22],[4.15,3.1]]) {
    box(wall,x,0,-.11,w,1.86,.21); box(iron,x,1.85,-.12,w,.085,.23);
    box(iron,x,2.85,-.1,w,.055,.06);
    for (let u=x-w/2+.1;u<x+w/2-.05;u+=.165) {
      line(iron,[u,1.92,-.1],[u,3.13,-.1],.017);
      rod(iron,[u,3.11,-.1],[u,3.25,-.1],.039,.003,4);
    }
  }
  box(iron,1.06,2.8,-.12,3.28,.13,.2);
  for (const x of [-.48,2.6]) box(iron,x,0,-.13,.13,2.84,.23);
  for (let x=-5.47;x<-.5;x+=1.02) box(iron,x,.016,-.01,.026,1.82,.02);
  for (const x of [2.78,2.99]) {
    box(silver,x,1.43,-.026,.155,.31,.05);
    for (let j=0;j<5;j++) box(iron,x,1.53+j*.026,-.003,.104,.01,.006);
  }
  box(iron,-1.65,2.36,-.022,1.96,.62,.18);
  sign(-1.65,2.67,.074,1.9,.56,'کافه گنبد','','#f5f5ee','#172d41',0);
  rod(silver,[-.73,2.38,.05],[-.73,2.38,.43],.018);
  b.ball('glow:#c4edff',-.73,2.53,.39,.052,.21,.21,16);

  // Twin projecting balconies: close-spaced fluted skirt, matte glazing and wooden dividers.
  for (let level=0;level<3;level++) {
    const y = 2.52+2.88*level;
    box(wall,0,y,-9.87,10.76,.32,7.34);
    box(ink,0,y-.006,-6.236,10.76,.424,.104);
    if (level===2) break;
    box('plaster:#a0988f',0,y+.32,-7.96,10.97,2.56,.22);
    box('metal:#aaa89f',0,y+.418,-6.29,10.74,.61,.082);
    for (let j=0;j<156;j++) {
      const x=-5.35+j*.0688;
      b.quad(silver,[x,y+.42,-6.25],[x+.026,y+.42,-6.192],[x+.026,y+1.02,-6.192],[x,y+1.02,-6.25]);
    }
    box('metal:#e0ded6',0,y+.986,-6.26,10.75,.132,.16);
    box(silver,0,y+2.245,-6.31,10.74,.08,.105);
    const px = v => (v-795)*.00673;
    const posts = level ? [45,248,316,504,677,809,871,1144,1226,1291,1469,1575]
                        : [43,118,270,357,431,602,675,800,1087,1159,1425,1553];
    for (let j=0;j<posts.length;j++) {
      const x=px(posts[j]), end=px(posts[j+1]);
      box(walnut,x,y+1.1,-6.275,.054,[0,3,4,5,6,8,9,11].includes(j)?1.78:1.16,.093);
      if (j===posts.length-1) continue;
      box(j===7?'plaster:#d2c8bc':j%3?'#b4c6c2':'#c3d0ca',(x+end)/2,y+1.11,-6.339,end-x,1.134,.028);
    }
    for (const [a,c,h] of (level?[[45,248,1.5],[504,677,1.49],[871,1144,1.9]]:[[118,270,1.82],[800,1087,1.85],[1159,1425,1.47]]))
      box(walnut,(px(a)+px(c))/2,y+h,-6.278,px(c)-px(a),.058,.083);
    box(wall,.63,y+.43,-6.357,.099,1.98,.155);
    for (let j=0;j<4;j++) box(silver,.629,y+1.23+.308*j,-6.274,.011,.217,.022);
  }
  rod('metal:#465367',[5.34,2.54,-6.147],[5.34,8.71,-6.147],.046);
  for (let j=-3;j<=3;j++) {
    const x=1.5*j;
    line(iron,[x,2.52,-6.94],[x,2.36,-6.94],.01);
    b.lathe(iron,x,-6.94,2.332,[[.064,0],[.029,.04],[.027,.073]],7);
    b.ball(j%3?'glow:#fff3ce':'#efd899',x,2.304,-6.94,.059,.068,.059,7);
    box('glow:#fff6e3',x,2.511,-6.4,.19,.012,.05);
  }
  line('#6c675e',[-2.8,2.85,-6.176],[-3.14,2.39,-5.22],.008);
  b.ball('glow:#fff4d0',-3.14,2.34,-5.22,.045,.066,.045,7);

  // The two screens are different. Bar endpoints measured in rectified elevations.
  const screen = (l,w,n,rows,cols) => {
    const X = u => l+w*u/n, Y = v => 2.5-v/196;
    const hem = j => [l+j*.038,.026+.012*sin(j),-7.72+.03*(j%2)];
    for (let j=0;j<Math.ceil(w/.038);j++) {
      const a=hem(j), c=hem(j+1);
      b.quad(j%2?'fabric:#c4c1b6':'fabric:#eeebe2',a,c,[c[0],2.52,c[2]],[a[0],2.52,a[2]]);
    }
    b.quad(glass,[l,0,-7.605],[l+w,0,-7.605],[l+w,2.52,-7.605],[l,2.52,-7.605]);
    for (const [v,a,c] of [[4,0,n],[486,0,n],[57,0,n],...rows])
      box(iron,X((a+c)/2),Y(v)-.022,-7.546,w*(c-a)/n,.044,.086);
    for (const [u,a,c] of [[4,0,490],[n-4,0,490],...cols])
      box(iron,X(u),Y(c),-7.544,.047,(c-a)/196,.09);
  };
  screen(-2.18,2.8,560,
    [[113,0,560],[168,117,338],[168,446,560],[219,0,229],[278,0,446],[304,0,446],[365,0,117],[365,338,560],[427,0,560]],
    [[117,0,219],[117,278,427],[229,57,113],[229,168,304],[338,0,57],[338,113,278],[338,304,427],[446,113,365],[446,427,490]]);
  screen(.9,3.84,768,
    [[111,384,768],[166,0,110],[166,492,596],[225,110,220],[225,492,768],[249,0,768],[306,0,110],[306,220,384],[306,596,768],[362,384,596],[427,0,220],[427,492,768]],
    [[110,57,427],[220,0,490],[384,57,490],[441,362,490],[492,0,490],[596,57,427],[660,0,111],[660,225,249]]);
  for (const x of [-2.32,.76,4.88]) box(iron,x,0,-7.575,.28,2.52,.28);
  for (const [x,y,h] of [[-1.88,1.65,.47],[1.18,1.45,.36],[3.09,1.58,.65]]) {
    box('metal:#303239',x,y-h/2,-7.523,.462,h,.035);
    // Low-contrast insets: dark silhouettes and silver flecks only; prints indistinct.
    for (let j=0;j<29;j++) {
      const u=.125*cos(j*2.7+x), v=.32*h*sin(j*3.92+x);
      box(j%4?'#45464d':'#7a7c80',x+u,y+v,-7.504+.00055*j,.058+.035*cos(j),.068+.047*sin(j),.008);
    }
  }
  box(walnut,5.26,0,-7.6,.48,2.5,.14);
  box(wall,-5.2,0,-7.58,.6,2.52,.2);
  box(iron,-3.68,2.33,-7.566,2.44,.19,.19);
  for (const x of [-4.89,-4.37,-3.86]) box(iron,x,0,-7.57,.056,2.35,.098);
  box(iron,-4.38,0,-7.56,1.04,.082,.11);
  b.quad(glass,[-4.89,.06,-7.555],[-3.85,.06,-7.555],[-3.85,2.35,-7.555],[-4.89,2.35,-7.555]);

  // Four moulded garden chairs. Curved lip and staggered open web wrapping the arms.
  const chair = (k,x,z,yaw) => {
    const p = (u,h,v) => [x+cos(yaw)*u+sin(yaw)*v,h,z+cos(yaw)*v-sin(yaw)*u];
    for (const u of [-1,1]) for (const v of [-1,1])
      rod(k,p(.23*u,.01,.235*v),p(.165*u,.444,.157*v),.014,.021);
    b.disc(k,x,z,.427,.246,.246,.034,12);
    const rim = (i,j) => {
      const t=(i-4)*.502, r=.232+.017*j;
      return p(sin(t)*r,.455+j*(.08+.042*cos(t)),-cos(t)*r);
    };
    for (let i=0;i<8;i++) for (let j=1;j<=3;j++) {
      line(k,rim(i,j),rim(i+1,j),j===3?.021:.011);
      line(k,rim(i,j-1),rim(i,j),.014);
      if ((i+j)%3) line(k,rim(i,j%2?j:j-1),rim(i+1,j%2?j-1:j),.011);
      if (i===7) line(k,rim(i+1,j-1),rim(i+1,j),.017);
    }
  };
  chair('#139746',-5.14,-6.19,1.97); chair('#a5212d',-4.78,-7.02,.4);
  chair('#ed6818',-4.25,-5.89,-2.57); chair('#088bc3',-4.02,-6.74,-1.04);
  box(iron,-4.57,.722,-6.45,.74,.032,.7);
  for (const i of [-1,1]) for (const j of [-1,1])
    line(iron,[-4.57+.32*i,.01,-6.45+.32*j],[-4.57-.22*i,.73,-6.45-.22*j],.019);
  box('metal:#807d77',-5.46,1.69,-6.32,.086,.2,.19);
  line(silver,[-5.43,2.13,-.24],[-5.43,2.13,-6.32],.022);
  line(silver,[-5.43,2.13,-6.32],[-5.43,1.87,-6.32],.022);
  rod(silver,[-5.5,.51,-1.34],[-5.38,.51,-1.34],.021);
  rod(silver,[-5.38,.51,-1.34],[-5.38,.44,-1.34],.016);
  box(iron,-5.317,.315,-6.86,.294,.041,.302);
  for (const i of [-1,1]) for (const j of [-1,1])
    line(iron,[-5.317+.146*i,.015,-6.86+.15*j],[-5.317+.107*i,.337,-6.86+.11*j],.034);

  // Pots, trailing vine and the two thin, sparsely leafed courtyard trees.
  const leaf = (x,y,z,t,h,s,k) => {
    const p = (u,v) => [x+s*(cos(t)*v+sin(t)*u),y+h*v+.058*sin(PI*v),z+s*(sin(t)*v-cos(t)*u)];
    b.quad(k,p(0,0),p(.34,.51),p(0,1),p(-.33,.41));
  };
  const pot = (x,y,z,s,k,seed) => {
    b.lathe(k,x,z,y,[[.37*s,0],[.48*s,.9*s],[.53*s,.91*s],[.51*s,s]],8);
    b.disc('#4c352a',x,z,y+.92*s,.465*s,.465*s,.022*s,8);
    for (let j=0;j<27;j++) leaf(x,y+s,z,2.4*j+seed,s*(.63+.92*sin(j*4+seed)),s*(.81+.35*cos(j)),
      seed%4===0 || seed===3 || seed===9 ? (j%3?'#683b4d':'#513148') : ['#446431','#769641','#a0ac4e'][j%3]);
  };
  const pots=['#dad044','#855549','#3bbcc6','#faf5eb','#edf0e3','#66735f','#b63827','#6d5443','#8a5651','#efc72b','#86643a','#eccc25','#78983a','#f7f5eb','#93ccc4','#92534b','#eeeadd'];
  pots.forEach((k,i)=>pot(-2.05+i*.231,0,-7.28+.048*sin(i*2),i===13?.253:.145+.041*cos(i*2.35),k,i));
  for (const [x,z,h] of [[.9,-7.29,1.49],[5.34,-7.02,2.44]]) {
    rod('#635535',[x,0,z],[x,h,z],.021);
    for (let i=0;i<94;i++) leaf(x+.03*sin(i),h*i/95,z,2.4*i,.228*cos(i*5),.17+.061*sin(i),i%2?'#516624':'#799539');
  }
  box('#816349',-5.22,0,-3.04,.56,.054,4.56);
  for (let j=0;j<18;j++) box(j%2?'#af7657':'#d19762',-4.99,.02,-.88-.252*j,.094,.113,.214);
  for (const z of [-4.37,-2.04]) {
    const fork=[-5.19,1.65,z+.13], bark='wood:#806148';
    rod(bark,[-5.22,0,z],fork,.053,.034);
    for (let i=0;i<7;i++) {
      const a=[-5.17+.28*cos(i),2.72+i*.2,z+.57*sin(i*2.4)];
      rod(bark,fork,a,.023,.012);
      for (let j=0;j<4;j++) {
        const c=[a[0]+.43+.64*sin(j*2.26+i),a[1]+.76+.52*cos(3*j+i),a[2]+.97*sin(4*i+j*1.5)];
        const mid=a.map((v,m)=>(v+c[m])*.5+.082*sin(i*j+2*m));
        line(bark,a,mid,.011); line(bark,mid,c,.006);
        for (let n=0;n<9;n++) leaf(...mid.map((v,m)=>v+(c[m]-v)*n/8),n*2.4,.07,.117,n%2?'#a7ac38':'#75874a');
      }
    }
  }

  // Just the visible portion behind the left slider: stone-topped desk and stair landing.
  box('plaster:#ede4cf',-1.42,0,-10.56,.2,2.52,5.68);
  box('plaster:#eee1c6',-5.45,0,-10.53,.09,2.52,5.74);
  box(wall,-5.26,2.24,-10.55,.39,.28,5.7);
  box('wood:#a7763f',-4.68,0,-8.84,.75,.91,2.16);
  box('stone:#51494b',-4.68,.91,-8.84,.86,.066,2.27);
  for (const y of [.12,.76]) box(walnut,-4.30,y,-8.84,.024,.027,2.12);
  for (const z of [-7.93,-9.67]) pot(-4.59,.976,z,.21,'#eee8dc',6);
  for (const [z,y,r] of [[-8.31,1.24,.75],[-10.22,1.65,.47],[-11.39,1.18,.38]]) {
    for (let i=0;i<9;i++) {
      const p = (s,a) => [-5.393+r*s*.022,y+r*s*cos(a),z+r*s*sin(a)], a = i*2*PI/9;
      b.quad('fabric:#e2c99e',p(.08,a),p(.67,a+.36),p(.97,a+.25),p(.99,a-.18));
      b.quad('fabric:#d4b481',p(.08,a),p(.99,a-.18),p(.83,a-.29),p(.48,a-.33));
      line('#bc914d',p(.99,a-.18),p(.97,a+.25),.009);
    }
    b.ball('#ba9045',-5.388,y,z,.021,.105,.105,6);
  }
  for (const z of [-10.54,-11.34]) {
    box('fabric:#817e7b',-4.97,.41,z,.53,.105,.59); box('fabric:#918e8e',-5.205,.51,z,.099,.43,.57);
    for (const s of [-1,1]) {
      line(iron,[-4.76,.012,z+.27*s],[-4.76,.66,z+.27*s],.021);
      line(iron,[-4.76,.66,z+.27*s],[-5.19,.66,z+.27*s],.018);
      line(iron,[-5.17,.012,z+.27*s],[-5.17,.49,z+.27*s],.022);
      box(walnut,-4.02+s*.21,0,z,.045,.434,.05);
    }
  }
  box('wood:#9e6135',-4.02,.43,-10.94,.58,.055,1.21);
  pot(-4.02,.485,-10.94,.134,'#d7ad53',4);
  box('stone:#a79986',-3.53,0,-12.61,3.86,.11,1.57);
  box('stone:#51494b',-3.53,0,-11.819,3.86,.109,.024);
  box(wall,-5.02,.11,-12.69,.75,1.39,1.11);
  for (const z of [-12.29,-13.02]) line(wall,[-2.24,.085,z],[-4.67,1.435,z],.085);
  for (let i=0;i<8;i++) {
    const x=-2.36-.306*i, y=.22+.17*i;
    box('stone:#d2c7b9',x,y,-12.69,.303,.066,1.04);
    line(iron,[x,y,-12.21],[x,y+.91,-12.21],.022);
  }
  for (const h of [.65,1.08]) line(iron,[-2.25,h,-12.21],[-4.62,h+1.32,-12.21],.069);
  box(glass,-4.24,.11,-11.99,2.24,2.41,.016);
  box(wall,-3.11,.11,-11.99,.052,2.41,.065);
  box(iron,-3.23,1.77,-11.92,.865,.475,.062);
  for (const x of [-3.44,-3.02]) for (const y of [1.79,2.01])
    box('glow:#97b5c7',x,y,-11.885,.404,.205,.013);
  pot(-3.1,.11,-11.96,.226,'#efd5ae',7);
  pot(-4.81,.11,-11.91,.222,'#faf1e1',5);
  pot(-3.67,.11,-11.91,.166,'#e1c4b5',6);
  for (const z of [-8.3,-10.47,-12.56]) for (const x of [-4.31,-2.35])
    b.disc('glow:#fff8df',x,z,2.48,.125,.125,.042,10);
}
