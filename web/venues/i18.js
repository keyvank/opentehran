// Naeim Lounge, Jamileh Sheikhi St. Table locations from the reverse view off the landing.
const tables = [[.3,-2.12,'023'],[.3,-4.52,'0123'],[.3,-7.04,'02'],
  [2.91,-2.12,'0123',1],[2.91,-4.52,'0123',1],[2.91,-7.04,'02']];
export const venue = {
  name: 'Naeim Lounge', fa: 'کافه رستوران نعیم لانژ',
  // Balad poi_photo-2503452/53 gate, 54/56/57 courtyard, 55 dining, 60/61 reception & ceramics.
  photos: ['https://balad.ir/p/5aK3oHoQwOuEfE/gallery'],
  observed: 'Exact Persian name on Jamileh Sheikhi off Kheradmand Jonubi, Iranshahr, Tehran, 13 m from pin. Matching NAEIM lettering at gate and desk. Black mesh gates, three neon food icons, uplighted bamboo walk, six tables, paired canvas shades, open stair over lower glazing, white terrace and two recessed brick balconies with paired lights.',
  estimated: 'Scaled from doors, treads and chairs in night views. Court is the walkable level; lower shop drop and rooms behind the windows compressed, upper rooms, display positions and foliage approximate.',
  width: 9.6, depth: 15, entry: -3.06,
  eye: [-3.04,-.73,.218], aim: [.06,-11.2],
  solids: [[-4.72,-7.5,.08,7.5],[4.72,-7.5,.08,7.5],[0,-14.9,4.8,.1],
    [-4.47,-.15,.33,.15],[-4.35,-5.3,.33,5.2],[1.37,-.1,3.43,.1],
    [1.73,-.62,1.47,.47],[0,-11.55,4.65,3.45],[4.32,-4.62,.31,3.98],
    ...tables.map(([x,z,d,r]) => [x,z,r?1.06:.92,d==='02'?.45:1]),
    ...[-1.28,-3.36,-5.8,-8].map(z => [-1.04,z,.2,.2]),
    ...[-3.34,-5.83].map(z => [1.6,z,.2,.2])],
};

export function draw(b, sign) {
  const {sin,cos,PI} = Math, box=b.box.bind(b), q=b.quad.bind(b), floor=b.floor.bind(b);
  const wall='plaster:#e7dfd0', chalk='plaster:#f6f1e8', brick='brick:#ad8769', ceiling='brick:#cba77e',
    iron='metal:#252427', chair='metal:#353534', inox='metal:#babab2', frame='metal:#44332c',
    grey='concrete:#978e80', pane='glass:#bad1d1', light='glow:#fff3cd', blue='glow:#31afff';
  const rod=(key,a,c,r,e=r,n=r<.03?3:5)=>b.rod(key,a,c,r,e,n);
  const front=(key,x,y,z,w,h)=>q(key,[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z]);
  function mesh(p,n,m,t,key) {
    for(let i=1;i<n;i++) {const u=i/n; q(key,p(u-t,0),p(u+t,0),p(u+t,1),p(u-t,1));}
    for(let i=1;i<m;i++) {const v=i/m, a=t*n/m; q(key,p(0,v-a),p(1,v-a),p(1,v+a),p(0,v+a));}
  }
  // Continuous neon strips in local sign coordinates. Same handwritten mark on the projecting box and brick.
  function stroke(p,k,r,points) {
    const edge=points.map(([x,y],i)=>{
      const [a,c]=points[Math.max(0,i-1)], [u,v]=points[Math.min(i+1,points.length-1)];
      const t=r/Math.hypot(u-a,v-c), dx=(v-c)*t, dy=(a-u)*t;
      return [p(x+dx,y+dy),p(x-dx,y-dy)];
    });
    for(let i=1;i<edge.length;i++) q(k,edge[i-1][0],...edge[i],edge[i-1][1]);
  }
  function mark(x,y,z,w,side) {
    const k=side?'glow:#b1e6ff':blue, p=(u,v)=>[x+(side?0:u*w/100),y+v*w/100,z-side*u*w/100];
    stroke(p,k,1.6,[[-29,-16],[-36,-9],[-43,1],[-48,13],[-49,21],[-46,28],[-40,31],[-32,30],[-25,25],[-22,16],[-24,13],[-31,12],[-28,7],[-19,0],[-11,-3],[-10,0],[-14,12],[-13,15],[-2,12],[4,9],[5,4],[5,-2],[9,-7],[17,-8],[20,-5],[19,1],[16,10],[18,14],[26,14],[35,10],[35,5],[30,-5],[31,-10],[38,-13],[48,-13],[49,-6],[47,3],[42,13]]);
    stroke(p,k,1.6,[[-21,-20],[-13,-22],[-5,-21],[1,-17]]);
    stroke(p,k,1.3,[[39,15],[37,16],[36,19],[38,21],[40,20],[41,17],[39,15]]);
    sign(...p(28,-21),w*.45,w*.123,'','N A E I M','transparent',side?'#b9ecff':'#55cfff',side*PI/2);
  }
  box(wall,-4.47,0,-.185,.66,2.57,.29); box(chalk,-4.46,2.57,-.17,.68,.055,.34);
  box(wall,2.22,0,-.09,5.16,2.59,.18); box(iron,-2.25,2.42,-.105,3.78,.17,.15);
  box(iron,-4.46,2.49,.025,.095,.105,.15); box('metal:#181a27',-4.46,2.31,.34,.105,.47,.51);
  for(const s of [-1,1]) mark(-4.46+s*.056,2.54,.34,.36,s);
  box(iron,-4.245,1.19,-.027,.14,.345,.04); front(inox,-4.298,1.22,-.004,.105,.22);
  for(let i=0;i<5;i++) front(iron,-4.286,1.25+i*.031,0,.076,.01);
  for(const [x,z,side] of [[-4.09,-.145,1],[-2.06,-.087,0]]) {
    const w=side?1.87:1.7, p=(u,v)=>[x+(side?0:u*w),.05+v*2.34,z-side*u*w];
    const rail=(u,y,l,h)=>box(iron,x+(side?0:u),y,z-side*u,side?.052:l,h,side?l:.052);
    for(const u of [0,.38*w,w]) rail(u,.05,.05,2.34);
    for(const h of [.05,1.45,1.99,2.36]) rail(w/2,h,w,.048);
    rail(w*.19,.1,.38*w,1.36); mesh(p,35,47,.00145,iron);
  }
  mesh((u,v)=>[-4.67+9.34*u,2.61+.92*v,-.088],177,18,.00029,iron);
  for(const x of [-4.67,-2.89,-1.77,-.36,1.13,2.73,4.67]) box(iron,x,2.58,-.09,.04,.99,.04);
  for(const y of [2.58,3.53]) box(iron,0,y,-.09,9.4,.04,.047);
  const red='glow:#ff3624', gold='glow:#ffab25', white='glow:#fff7d5';
  const icon=(x,k,pts)=>stroke((u,v)=>[x+u*.01,3.06+v*.01,-.043],k,1.14,pts);
  icon(.27,gold,[[-21,4],[-20,10],[-16,16],[-9,21],[0,23],[9,21],[16,16],[20,10],[21,4],[-21,4]]);
  icon(.27,'glow:#6dd548',[[-20,0],[-14,-2],[-7,1],[0,-2],[7,1],[14,-2],[20,0]]);
  icon(.27,red,[[-20,-6],[-20,-12],[20,-12],[20,-6],[11,-6]]);
  icon(.27,gold,[[-21,-6],[0,-6],[7,-12],[13,-6],[21,-6]]);
  icon(.27,gold,[[-21,-16],[-18,-20],[18,-20],[21,-16],[-21,-16]]);
  for(const a of [-12,0,12]) icon(.27,white,[[a-2,10],[a,13],[a+2,10]]);
  icon(1.91,gold,[[-23,-4],[4,18],[13,13],[20,3],[24,-10],[18,-11],[13,0],[4,12]]);
  icon(1.91,red,[[-21,-5],[-13,-10],[-9,-9],[-10,-16],[-6,-17],[-4,-9],[2,-10],[5,-7],[15,-10]]);
  for(const a of [-7,6]) icon(1.91,white,[[a-3,-3],[a,1],[a+4,-2],[a,-6],[a-3,-3]]);
  icon(3.55,white,[[-17,2],[13,2],[11,-7],[6,-13],[-9,-13],[-15,-7],[-17,2]]);
  icon(3.55,white,[[13,0],[20,0],[21,-4],[18,-9],[11,-9]]);
  icon(3.55,white,[[-19,-15],[17,-15],[11,-18],[-13,-18],[-19,-15]]);
  for(const a of [-8,-2,4]) icon(3.55,gold,[[a,6],[a+1,10],[a-2,16],[a-1,20]]);

  // Aggregate inlays, glass edge channel, exposed square paving at the foot of the stair.
  box(grey,0,-.16,-7.5,9.6,.16,15);
  for(const s of [-1,1]) {
    const d=s<0?10.67:10.82;
    box(wall,s*4.72,0,-11+d/2,.16,3.14,d); box(inox,s*4.72,3.14,-11+d/2,.16,.04,d);
    box(brick,s*4.72,0,-13,.16,11.86,4);
  }
  floor('stone:#756558',-4.42,-5.6,.44,10.45,.004);
  floor('metal:#48494a',-1.43,-3.77,.27,7.54,.004);
  for(let i=0;i<12;i++) floor('glass:#b6cac8',-1.43,-.31-i*.625,.25,.595,.009);
  function gravel(x,z,l,across) {
    floor('stone:#847566',x,z,across?l:.22,across?.16:l,.006);
    for(let i=0;i<l*16;i++) {
      const u=(i/16-l/2), v=.066*sin(i*31.92), a=x+(across?u:v), c=z+(across?v:u), r=.035+.009*sin(i*4);
      q(['#b6a58e','#d2c2a8','#a29483'][i%3],[a-r,.009,c],[a,.021,c-r],[a+r,.01,c],[a,.012,c+r]);
    }
    for(let j=0;j<l-.3;j++) {
      const a=x+(across?.45+j-l/2:0), c=z+(across?0:.45+j-l/2);
      floor(inox,a,c,.117,.117,.016); floor(white,a,c,.078,.078,.021);
    }
  }
  gravel(-1.17,-4.2,8.3,false); gravel(-4.23,-4.35,7.4,false);
  for(const z of [-1.02,-3.35,-5.85,-8.19]) gravel(1.8,z,5.65,true);
  floor('tile:#62594e',-2.82,-7.79,3.01,.78,.014);
  for(let i=0;i<31;i++) floor(iron,-4.29+.098*i,-7.79,.009,.78,.018);
  for(let i=0;i<9;i++) floor(iron,-2.82,-7.4-.097*i,3,.009,.02);
  for(const [z,d] of [[-.67,2.61],[-3.43,4.44]]) {
    const p=(u,v)=>[4.62-u,2.95-.125*u-.055*sin(u*1.22),z-v];
    for(let i=0;i<5;i++) q('fabric:#d6bf95',p(i*.52,0),p(i*.52,d),p(i*.52+.52,d),p(i*.52+.52,0));
    for(const v of [0,d]) rod(inox,p(0,v),p(2.6,v),.024);
    box('fabric:#e1cda8',2.02,2.43,z-d/2,.016,.195,d); box(inox,2.02,2.618,z-d/2,.04,.036,d);
    box(inox,4.57,2.94,z-d/2,.14,.095,d); box(light,4.52,2.89,z-d/2,.036,.03,d);
  }

  // Open treads and saw-tooth plaster cheeks; the lower bar sits behind a glass guard.
  const landing=2.09;
  for(let i=0;i<11;i++) {
    const y=.19*i, z=-8.2-i*.267;
    box('stone:#595044',-3.39,y+.085,z,1.48,.105,.263);
    for(const x of [-4.2,-2.58]) {box(chalk,x,y,z,.145,1.07,.267); box(inox,x,y+1.07,z,.149,.014,.265);}
  }
  rod(iron,[-3.39,.015,-8.11],[-3.39,1.96,-11],.094,.094,4);
  box(wall,0,1.84,-13,9.28,.25,4); box(chalk,1.065,1.79,-11.075,7.15,1.23,.19);
  box(inox,1.065,3.02,-11.075,7.15,.023,.20);
  front(pane,-1.23,0,-8.27,5.85,.88);
  q(pane,[-1.23,0,-8.27],[-1.23,.88,-8.27],[-1.23,.88,-11],[-1.23,0,-11]);
  for(const x of [-1.23,.71,2.65,4.59]) {
    box(inox,x,0,-8.27,.039,.9,.047);
    for(const y of [.23,.68]) box(inox,x,y,-8.27,.11,.036,.059);
  }
  box(brick,0,0,-14.9,9.28,11.86,.2);
  function windows(z,y,h,H,left,right,n) {
    const [a,c]=left,[d,e]=right;
    for(const [x,u] of [[-4.64,a],[c,d],[e,4.64]]) box(wall,(x+u)/2,y,z,u-x,H,.18);
    for(const [x,u] of [left,right]) {
      if(H>h) box(wall,(x+u)/2,y+h,z,u-x,H-h,.18);
      for(const v of [y,y+h-.09]) box(frame,(x+u)/2,v,z+.026,u-x,.09,.16);
      for(let j=0;j<=n;j++) box(frame,x+.04+(u-x-.08)*j/n,y+.09,z+.026,.08,h-.18,.16);
      front(pane,x+.04,y+.06,z+.042,u-x-.08,h-.12);
    }
  }
  windows(-11.29,0,1.84,1.84,[-2.21,1.03],[1.35,4.47],3);
  for(const [x,y,z] of [[-1.22,.44,-11.12],[-2.63,2.86,-12.65]]) {
    box(iron,x,y,z,.031,.57,.031);
    for(const v of [.07,.48]) box(inox,x,y+v,z-.041,.031,.032,.085);
  }
  box(chalk,.95,0,-13.22,6.52,.68,.76); box(inox,.95,.68,-13.22,6.55,.036,.79);
  box(wall,.51,.1,-14.68,1.58,1.71,.24); front(frame,.07,.87,-14.55,.82,.64);
  front(chalk,.11,.91,-14.546,.74,.56); front('stone:#b6a387',.18,.98,-14.541,.6,.42);
  for(const x of [-1.12,2.71]) box(light,x,1.77,-12.18,2.72,.035,.07);
  for(let j=0;j<4;j++) box(inox,-.53,.036+.31*j,-12.58,.85,.025,.52);
  for(const x of [-.94,-.12]) box(chalk,x,0,-12.58,.039,1.05,.52);
  for(let j=0;j<6;j++) b.disc(j%3?'#ac3926':'#dfb452',-.84+j*.124,-12.46,.06,.044,.044,.17,6);
  for(const x of [-.73,-.36]) for(const y of [.37,.68]) b.disc('#d59b60',x,-12.58,y,.146,.146,.13,9);
  box(inox,1.94,.72,-13.2,.69,.43,.45); front(iron,1.64,.8,-12.96,.6,.21);
  for(const x of [2.44,2.69]) b.lathe(iron,x,-13.17,.72,[[.09,0],[.062,.31],[.118,.34],[.12,.51]],7);
  for(const x of [-4.46,4.46]) box(wall,x,landing,-11.87,.36,2.79,1.74);
  windows(-12.82,landing,2.24,2.79,[-3.58,-.43],[.95,3.58],3);
  box(wall,-2.11,landing,-13.64,2.75,.97,.54); box(chalk,-2.11,3.06,-13.64,2.8,.054,.59);
  mesh((u,v)=>[-3.46+2.7*u,2.11+.93*v,-13.36],57,21,.0018,inox);
  box(iron,-3.12,3.11,-13.68,.37,.31,.06); mark(-1.88,3.87,-14.76,.94,0);
  box(chalk,-2.11,4.35,-13.64,2.37,.19,.32); box(light,-2.11,4.34,-13.64,2.25,.012,.22);
  for(const x of [-3.06,-1.16]) rod(iron,[x,4.54,-13.64],[x,4.89,-13.64],.009);
  // Three lit octagonal vitrines with small ceramic objects seen in the gallery.
  box(chalk,2.41,landing,-14.72,4.44,2.79,.12);
  for(const x of [1.21,2.18,3.15]) {
    const w=x===2.18?.28:.44, p=(u,v)=>[x+w*u,3.71+.28*v,-14.48];
    const outline=[[-1,-.4],[-.6,-1],[.6,-1],[1,-.4],[1,.4],[.6,1],[-.6,1],[-1,.4],[-1,-.4]];
    for(let i=1;i<9;i++) rod(chalk,p(...outline[i-1]),p(...outline[i]),.025,.025,4);
    b.lathe('#d3b288',x,-14.48,3.45,[[.07,0],[.12,.1],[.097,.16],[.036,.21],[.04,.28]],8);
  }
  for(let level=0;level<3;level++) {
    const y=4.88+level*3;
    box(ceiling,0,y,-12.8,9.28,.21,4);
    if(level<2) {
      windows(-12.84,y+.21,2.52,2.79,[-3.66,-.56],[.56,3.66],4);
      for(const x of [-4.48,4.48]) box(brick,x,y+.21,-11.9,.32,2.79,2.2);
      for(const x of [-2.27,2.27]) {
        for(const s of [-1,1]) box(chalk,x+s*1.63,y+.21,-14.69,1.1,2.79,.22);
        for(const v of [1.18,1.6,2.02]) {box(chalk,x,y+v,-14.66,2.16,.065,.28);box(light,x,y+v-.028,-14.6,2.1,.027,.1);}
      }
    }
    box(brick,0,y+.21,-10.9,level<2?8.64:9.28,.72,.2); box(inox,0,y+1.11,-10.77,9.28,.047,.046);
    box(inox,0,y-.022,-11.85,8.86,.024,.024);
    for(let i=-4;i<4;i++) {
      const x=(i+.5)*.96;
      box(inox,x,y,-10.79,.057,1.11,.059); box(chalk,x,y-.021,-12.8,.072,.022,4);
      const a=2*Math.floor(i/2)+1+(i%2===0?-.09:.09);
      box(chalk,a,y-.107,-11.85,.082,.084,.085);
      box(white,a,y-.113,-11.85,.074,.028,.074);
    }
  }
  // Graphite terrace furniture. The circular tables have spoke grooves and a low hoop;
  // the square perforated tops have broad diagonal bands and splayed pedestal feet.
  for(const [x,z,seats,round] of tables) {
    if(round) {
      b.disc(chair,x,z,.714,.605,.605,.035,28);
      b.lathe(iron,x,z,.75,[[.146,0],[.17,0]],20);
      b.lathe(iron,x,z,.15,[[.295,0],[.295,.032]],16);
      for(let j=0;j<24;j++) {
        const t=j*PI/12, p=(r,u)=>[x+r*cos(t)-u*sin(t),.752,z+r*sin(t)+u*cos(t)];
        q(iron,p(.18,0),p(.18,.005),p(.6,.006),p(.6,0));
        if(j%6===0) rod(chair,[x+.295*cos(t),0,z+.295*sin(t)],[x+.295*cos(t),.72,z+.295*sin(t)],.025);
      }
    } else {
      box(chair,x,.71,z,.82,.04,.82); floor(iron,x,z,.71,.71,.752);
      for(let i=-10;i<=10;i++) floor(chair,x+i*.033,z,.015,.707,.754);
      for(const s of [-1,1]) {
        const p=(u,v)=>[x+u,.756,z+s*v];
        q(chair,p(-.39,-.335),p(-.335,-.39),p(.39,.335),p(.335,.39));
        for(const [a,c] of [[.36,0],[0,.36]]) rod(iron,[x,.16,z],[x+a*s,.018,z+c*s],.021,.02,4);
      }
      box(iron,x,.08,z,.066,.63,.066);
    }
    for(const seat of seats) {
      const a=seat*PI/2, c=cos(a), s=sin(a), d=round?.8:.62;
      const p=(u,v,h)=>[x+(d+v)*c-u*s,h,z+(d+v)*s+u*c];
      const [cx,,cz]=p(0,0,0);
      box(chair,cx,.419,cz,.427,.036,.427);
      for(const i of [-1,1]) {
        for(const j of [-1,1]) rod(chair,p(.204*i,.207*j,.01),p(.17*i,.161*j,.433),.012,.021);
        rod(chair,p(.185*i,.171,.439),p(.188*i,.233,.808),.018,.016);
      }
      const back=(u,v)=>p(.37*(u-.5),.17+.063*v,.449+.358*v);
      mesh(back,11,11,.022,chair);
      for(const h of [0,1]) rod(chair,back(0,h),back(1,h),.018);
    }
  }
  // Lance-shaped leaves from stalks, and tufts in flared unglazed pots.
  const greens=['#36472c','#516335','#728341','#718153','#a4a565'];
  function tuft(x,y,z,r,h,n,leaves=greens) {
    for(let j=0;j<n;j++) {
      const a=j*2.39+y*2.71, t=r*(.75+.24*sin(7*j+x)), u=t*sin(a), v=t*cos(a);
      const rise=h*(.53+.47*cos(j*4+x)), mid=y+.56*rise+.09, w=n===22?.014:n<8?.026:.06;
      q(leaves[j%leaves.length],[x,y,z],[x+.56*u+w*cos(a),mid+w*.66,z+.56*v-w*sin(a)],
        [x+u,y+rise,z+v],[x+.56*u-w*cos(a),mid-w*.66,z+.56*v+w*sin(a)]);
    }
  }
  function pot(x,y,z,h,grass=false) {
    if(y && !grass) box('stone:#b29572',x-.001,y,z,.38,.317,.38);
    else {
      b.lathe('stone:#c2a277',x,z,y,[[.124,0],[.225,.317],[.212,.33],[.2,.315]],8);
      b.lathe('#3e3524',x,z,y+.312,[[.2,0],[0,0]],8);
    }
    if(grass) tuft(x,y+.31,z,.29,h,22);
    else {
      rod('#685137',[x,y+.3,z],[x,y+h*.8+.3,z],.024,.012);
      for(let j=0;j<3;j++) tuft(x,y+.31+h*(.22+.22*j),z,.34-j*.04,h*.37,12);
    }
  }
  for(const z of [-1.28,-3.36,-5.8,-8]) pot(-1.04,.01,z,.64,true);
  for(const z of [-3.34,-5.83]) pot(1.6,.01,z,.47);
  for(let i=0;i<8;i++) pot(4.34,0,-.9-i*1.02,.71+.35*cos(i*4));
  for(const x of [-3.89,-1.27,-.55,.47,1.74,2.76,3.97]) pot(x,landing,-11.56,x===.47||x===3.97?1.52:1,x< -3);
  for(const y of [5.09,8.09]) for(const x of [-3.04,0,3.04]) pot(x,y,-11.49,1.36);
  box(light,-4.596,.118,-5.73,.038,.071,10.06);
  for(let i=0;i<50;i++) {
    const x=-4.37+.08*cos(i*7), z=-.82-i*.198, h=2.94+.41*sin(i*5)+.29*cos(i*1.47);
    rod('#827d41',[x,0,z],[x+.12,h,z+.19*sin(i)],.009,.004);
    for(let j=0;j<7;j++) {
      const t=.18+j*.134+.035*sin(5*i+2*j), u=x+t*.12, v=z+t*.19*sin(i);
      tuft(u,h*t,v,.311+.062*sin(i+j),.19*sin(i+j)+.08,6,j<2?['#aba74c','#e4d96f','#8c9748']:greens);
    }
  }
  // Blue ledge and twin trunks behind the street wall, with strings of warm pin lights.
  box(wall,1.75,0,-.67,2.81,.32,.82); box('tile:#33496e',1.75,.32,-.67,2.84,.077,.83);
  box(light,1.75,.23,-1.085,2.74,.026,.015);
  const bark='wood:#625042';
  rod(bark,[1.31,.37,-.69],[1.3,3.44,-.68],.234,.169,9);
  rod(bark,[2.12,.37,-.69],[2.65,4.52,-.65],.081,.059);
  for(let i=0;i<8;i++) {
    const x=1.34+.87*sin(8*i), z=-.68-.22*i, h=4.16+.73*(i%3);
    rod(bark,[1.3,3.4,-.68],[x,h,z],.105,.06);
    for(let j=0;j<3;j++) {
      const u=x+1.96*cos(i+j*8), v=z-.75-.64*sin(j+i), y=h+1.13+j*.89+.7*sin(i*4);
      rod(bark,[x,h,z],[u,y,v],.059,.013);
      const a=u+.65*cos(7*y), c=v-.54+.48*sin(7*z);
      rod(bark,[u,y,v],[a,y+.6,c],.016,.005);
      tuft(a,y+.6,c,.47,-.57,9,['#735137','#926847','#80583f']);
    }
  }
  for(let j=0;j<97;j++) {
    const t=j*1.25, v=j/97, x=1.31+(.245-.046*v)*cos(t), z=-.69+(.245-.046*v)*sin(t);
    front(light,x-.018,.58+v*2.84,z,.036,.042);
  }
  for(let i=0;i<32;i++) front('glow:#aaa3ff',2.2+.013*i+.087*cos(i*2),1+i*.105,-.69+.09*sin(i*2),.034,.041);
}
