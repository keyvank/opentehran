export const section = {
  title: 'Beykebab restaurant terrace', fa: 'تراس رستوران بی کباب',
  photos: [
    // Balad, Bamland gallery, poi_photo-905806. Read the reflection from right to left.
    'https://cdn.balad.ir/crowd-images/all/original/8c8bc722617343d1a4437a5ed0ee1657-ei_1648552429700.jpg'
  ],
  observed: 'Reflected in the Ducati Caffè window: three pale arches, a fez and curled moustache over the Beykebab lettering, two lit wall lamps, timber tables, yellow and white pressed-metal chairs and square-edged turquoise shrub boxes.',
  estimated: 'Scaled from the chairs in the reversed reflection. The window graphic obscures the glazing, heater top and some seats; their details, table spacing, paving joints and shadow lengths are estimates.',
  camera: [1.32,1.63,4.72], target: [.48,1.75,-.12]
};

export function draw(b,sign) {
  const dark='metal:#28262a', cream='plaster:#eddfca', timber='wood:#69422d', sky='glass:#76949f';
  const X=2.24, side=[-1,1], {cos,sin,PI}=Math;
  const tube=(m,a,c,r)=>b.rod(m,a,c,r,r,6);
  b.box('concrete:#8c8981',.5,-.17,1.45,15,.169,8.5);
  for(let i=0;i<17;i++) for(let j=0;j<15;j++)
    b.floor(['stone:#c9c4b8','stone:#c0bdb4','stone:#c4c0b7'][(i*7+j*j)%3],j-6.62+(i%2)*.24,i*.5-2.55,.995,.495,0);
  b.floor('stone:#85827d',.5,-1.89,15,1.13,.002);
  // The deep plaster reveals stop at a dark inner frame, well behind the applied shop badge.
  b.box('#252323',.5,0,-2.62,15,5.4,.15);
  b.box(cream,.5,4.02,-2.07,15,.48,1.14);
  b.box('stone:#b9a98c',.5,4.03,-1.49,15,.068,.07);
  b.box(dark,.5,4.5,-1.72,15,.15,.74);
  b.box(sky,.5,4.65,-1.43,15,.76,.024);
  b.box(dark,.5,5.41,-1.43,15,.045,.06);
  b.box(cream,-4.68,0,-2.07,4.64,4.02,1.14);
  b.box('stone:#c9bfb0',-3.1,0,-1.36,.5,4.5,.4);
  b.box(dark,-3.93,0,-1.47,.73,3.54,.12);
  for(let i=0;i<72;i++) b.box('metal:#cdbfa8',-3.93,.03+i*.048,-1.402,.688,.038,.045);
  b.box(cream,7.42,0,-2.07,1.16,4.02,1.14);
  for(const x of [X-3.4,X,X+3.4]) {
    const central=x===X, arc=(i,r,z)=>[x+r*cos(i*PI/28),2.72+r*sin(i*PI/28),z];
    for(let i=0;i<28;i++){
      const a=arc(i,1.2,-1.5), c=arc(i+1,1.2,-1.5);
      b.quad(cream,a,c,[c[0],4.02,-1.5],[a[0],4.02,-1.5]);
      b.quad('plaster:#ac9982',a,c,arc(i+1,1.2,-2.12),arc(i,1.2,-2.12));
      const z=central?-1.35:-2.06, m=central?'#f4f1e9':sky;
      b.quad(dark,arc(i,1.2,z),arc(i+1,1.2,z),arc(i+1,1.16,z),arc(i,1.16,z));
      if(i%2===0) b.quad(m,[x,2.72,z],arc(i,1.16,z),arc(i+1,1.16,z),arc(i+2,1.16,z));
      if(central) b.quad(dark,a,c,arc(i+1,1.2,z),arc(i,1.2,z));
    }
    for(const s of side) {
      b.box(sky,x+.60*s,.05,-2.08,1.19,2.67,.022);
      b.box(s<0?'#232932':'#2e2f30',x+.6*s,.05,-2.49,1.19,2.67,.04);
      b.box('metal:#918577',x+1.124*s,.06,-2.015,.009,2.28,.012);
      if(central) b.ball('glow:#ffbd75',x+.052*s+.32,1.84,-2.36,.017,.024,.017,6);
    }
    for(const k of [-1,0,1]) b.box(dark,x+k*1.17,0,-2.04,.06,2.73,.11);
    for(const y of [.01,2.34,2.68]) b.box(dark,x,y,-2.04,2.4,.062,.1);
    b.box('metal:#66594f',x,0,-1.84,2.4,.028,.43);
  }
  for(const d of side) {
    const x=X+1.7*d;
    b.box(cream,x,0,-2.07,1,4.02,1.14);
    b.box(dark,x,2.36,-1.48,1,.08,.096);
    b.box('metal:#b9aa95',x,2.44,-1.48,1,.26,.072);
    tube(dark,[x,1.82,-1.51],[x,1.82,-1.45],.066);
    const arm=[[1.82,-1.44],[2.04,-1.44],[2.09,-1.38],[2.09,-1.29],[2.03,-1.24],[1.97,-1.24]];
    for(let j=1;j<arm.length;j++) tube(dark,[x,...arm[j-1]],[x,...arm[j]],.014);
    b.lathe(dark,x,-1.24,1.9,[[.114,0],[.114,.012],[.056,.044],[.033,.084],[.02,.1]],12);
    b.ball('glow:#ffdf91',x,1.886,-1.24,.037,.05,.037,8);
  }
  // Sign relief: curved fez, hanging cord and the twin rolled tips below the board.
  b.box('#f4f1e9',X,2.4,-1.425,2.32,.32,.15);
  for(const s of side) b.box(dark,X+s*1.18,2.4,-1.425,.04,.32,.15);
  const hat=(i,t)=>[X+.05+(.45-.078*t)*i,3.56+.68*t-.045*i*i,-1.207-.083*i*i];
  for(let i=-8;i<8;i++){
    const a=i/8,c=(i+1)/8;
    b.quad('fabric:#a11929',hat(a,0),hat(c,0),hat(c,1),hat(a,1));
    b.quad('fabric:#691524',hat(a,0),hat(c,0),hat(c,-.06),hat(a,-.06));
    const back=t=>[X+.05+.372*t,4.24-.045*t*t,-1.51];
    b.quad('fabric:#871521',hat(a,1),hat(c,1),back(c),back(a));
  }
  for(const s of side) b.quad('fabric:#691524',hat(s,0),hat(s,1),[X+.05+.372*s,4.195,-1.51],[X+.05+.45*s,3.515,-1.35]);
  tube('metal:#ddd3bf',hat(.7,1),[X+.29,3.91,-1.205],.014);
  b.lathe('fabric:#273039',X+.29,-1.195,3.63,[[.031,0],[.049,.14],[.019,.26],[.028,.29]],9);
  const curl=[[0,2.63,0,2.35],[.092,2.65,.16,2.273],[.18,2.617,.31,2.246],[.32,2.493,.41,2.27],
    [.4,2.48,.481,2.34],[.432,2.52,.507,2.45],[.429,2.58,.491,2.56],[.393,2.63,.457,2.62],[.373,2.64,.408,2.646]];
  for(const s of side) for(let j=1;j<curl.length;j++){
    const p=(k,h,z=-1.236)=>[X+s*curl[k][h],curl[k][h+1],z];
    b.quad('#302723',p(j-1,0),p(j,0),p(j,2),p(j-1,2));
    for(const h of [0,2]) b.quad('metal:#897e70',p(j-1,h),p(j,h),p(j,h,-1.36),p(j-1,h,-1.36));
  }
  // Sloped, raised lowercase script on the actual badge.
  const letters={
    b:[[0,0],[.2,16],[1,17],[1.5,15],[0,4],[2,8],[4,9],[6,8],[6,4],[5,1.5],[3,0],[1,0],[0,1]],
    e:[[0,4],[3,4],[5,6],[5,8],[4,9],[2,8],[0,5],[0,2],[1,0],[4,0],[7,2]],
    y:[[0,9],[0,1],[1,0],[3,0],[6,4],[6,9],[6,-4],[5,-6],[3,-6],[3,-4],[7,1]],
    k:[[0,0],[.3,17],[1,16],[0,4],[4,9],[6,9],[6,7],[2,4],[4,0],[5,0],[7,2]],
    a:[[6,7],[5,9],[3,9],[1,7],[0,4],[0,1],[1,0],[3,0],[6,4],[6,9],[6,1],[7,0]]
  };
  [...'beykebab'].forEach((ch,i)=>{
    const pt=([u,v])=>[X-.91+.027*(i*7.7+u+.38*v),3.028+.024*v,-1.307];
    letters[ch].slice(1).forEach((p,j)=>tube('metal:#493e36',pt(letters[ch][j]),pt(p),.018));
  });
  sign(X+.22,2.903,-1.31,1.07,.136,'','TURKISH KITCHEN','transparent','#3e3836');
  sign(X-.87,2.58,-1.31,.32,.15,'','Cafe','transparent','#962135');
  sign(X+.85,2.58,-1.31,.55,.15,'','Restaurant','transparent','#962135');

  // Bent tube backs, pressed centre blades, splayed folded legs and pierced seats.
  function chair(x,z,yaw,m) {
    const p=(u,y,v)=>[x+u*cos(yaw)+v*sin(yaw),y,z+v*cos(yaw)-u*sin(yaw)];
    const seat=[[-.16,-.19],[.16,-.19],[.19,-.16],[.19,.16],[.16,.19],[-.16,.19],[-.19,.16],[-.19,-.16]];
    for(let i=0;i<8;i++){
      const a=seat[i],c=seat[(i+1)%8],r=(q,y)=>p(q[0],y,q[1]);
      b.quad(m,r(a,.443),r(c,.443),r(c,.395),r(a,.395));
      if(i%2===0) b.quad(m,r(a,.443),r(c,.443),r(seat[(i+2)%8],.443),p(0,.443,0));
    }
    for(const s of side) {
      for(const t of side) {
        const f=p(.211*s,.008,.208*t),h=p(.182*s,.423,.182*t);
        b.quad(m,f,h,p(.099*s,.411,.182*t),p(.18*s,.008,.208*t));
        b.quad(m,f,h,p(.182*s,.411,.098*t),p(.211*s,.008,.178*t));
        tube(dark,p(.199*s,0,.196*t),p(.199*s,.019,.196*t),.021);
        const [l,,r]=p(.199*s,0,.196*t);
        b.quad('stone:#827e78',[l,.004,r-.02],[l,.004,r+.02],[l-.2,.004,r-.064],[l-.2,.004,r-.126]);
        tube(m,p(.177*s,.28,.177*t),p(0,.384,0),.011);
      }
      const arc=[[.18,.412,-.08],[.206,.57,-.16],[.206,.76,-.22],[.184,.807,-.23],[.113,.836,-.245],[0,.844,-.25]];
      for(let j=1;j<arc.length;j++) {
        const q=([u,y,v])=>p(u*s,y,v);
        tube(m,q(arc[j-1]),q(arc[j]),.014);
      }
      b.quad(m,p(0,.44,-.168),p(s*.046,.44,-.158),p(s*.073,.842,-.237),p(0,.842,-.249));
      tube(m,p(s*.046,.44,-.158),p(s*.073,.842,-.237),.007);
      for(const k of [-1,0,1]) {
        const q=(u,v)=>p(k*.074+u,.445,s*.038+v);
        b.quad(dark,q(-.012,0),q(0,.012),q(.012,0),q(0,-.012));
      }
    }
  }
  for(let j=0;j<3;j++){
    const x=-2.04+j*1.76, z=j===1?-.08:0, gold='metal:#efa139', white='metal:#e8e7df';
    const shade=(u,v)=>[x+u,.003,z+v];
    b.quad('stone:#837f78',shade(-.97,-.57),shade(.35,-.57),shade(.55,.21),shade(-.8,.21));
    b.box(timber,x,.679,z,.85,.063,.78);
    for(let k=-2;k<=2;k++) b.box('wood:#956440',x,.742,z+k*.156,.855,.024,.154);
    for(const s of side){
      for(const t of side) {
        b.box(timber,x+s*.334,.003,z+t*.30,.065,.676,.065);
        const p=(u,v)=>[x+s*.334+u,.005,z+t*.30+v];
        b.quad('stone:#79766e',p(-.03,.03),p(.03,.03),p(-.25,-.15),p(-.34,-.15));
      }
      chair(x+s*.612,z+.04*s, -s*PI/2+(j-1)*.117,j===0?gold:white);
    }
    chair(x+.024,z-.578,.1-j*.12,j===2?white:gold);
    const u=x-.62,v=.96;
    b.floor('stone:#858077',u-.16,v-.065,1,.57,.004);
    b.box(dark,u,0,v,.646,.04,.403);
    b.box('metal:#22889b',u,.04,v,.714,.436,.462);
    b.floor('#43352b',u,v,.676,.423,.478);
    // Branches are staggered so the edges of the tubs remain visible through the foliage.
    for(let k=0;k<34;k++){
      const a=2.4*k+j, h=.79+.51*(.5+.5*sin(7*k+j)), w=.135+.14*cos(4.3*k);
      const stem=t=>[u+(.11+w*t)*cos(a),.48+(h-.48)*t,v+(.056+.75*w*t)*sin(a)];
      b.rod('wood:#584637',stem(0),stem(1),.01,.003,5);
      for(let n=0;n<18;n++){
        const g=a+n*2.4,[l,y,r]=stem(.18+.048*n);
        const leaf=(f,e)=>[l+.097*f*cos(g)+.024*e*sin(g),y+.058*f+.015*e,r+.097*f*sin(g)-.024*e*cos(g)];
        b.quad(['#455833','#788144','#425338','#5c713b','#773f39'][(k+j+n)%5],leaf(0,0),leaf(.55,1),leaf(1,0),leaf(.54,-1));
      }
    }
  }
  b.lathe('metal:#595958',-2.907,-.87,0,[[.22,0],[.22,.07],[.15,.106],[.042,.15],[.036,1.86],[.127,1.88],[.136,1.94],[.125,2.14],[.31,2.2],[.31,2.22],[.124,2.27],[.02,2.29]],16);
  for(let k=0;k<6;k++) b.disc(dark,-2.907,-.87,1.956+k*.033,.139,.139,.012,16);
}
