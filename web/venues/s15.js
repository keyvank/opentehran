// Behtarino: 01cc8c5b-f8a6-47f8-a6ff-299df3a0f212 (towards counter),
// a2b66918-78b3-4430-b016-99aec90fd001 (towards Moshiri Alley).
export const venue = {
  name: 'Ali Bi Hookah Cafe', fa: 'کافه قلیون علی بی',
  photos: ['https://behtarino.com/p/dbymbscrhy~کافه-قلیون-علی-بی'],
  observed: 'Exact Persian name, No. 2 Moshiri Alley off North Mofatteh, Tehran, pin 12 m away. Narrow glazed entry with a black round arch, orange curtains and a street engraving; grey buttoned booths, curved coloured chairs, bare bulbs, backlit dado, painted figure, diamond mirror columns and yellow hookah light beside the service hatch.',
  estimated: 'Both photos are interior views. Door held open; exterior surround, depth of the entry return, distances between bays and hidden seats inferred. Room length compressed. Wall paintings and little picture cards interpreted in relief; small writing illegible.',
  width: 6.24, depth: 15, entry: -1.26,
  eye: [-1.32,-3.52,-.082], aim: [1.83,-10.15],
  solids: [
    [-3.06,-7.5,.06,7.5],[3.06,-7.5,.06,7.5],[0,-14.94,3.12,.06],
    [-2.465,-.11,.535,.11],[-.055,-.11,.535,.11],[1.74,-2.16,1.26,2.16],
    [-2.7,-.67,.28,.32],[.36,-2.47,.12,1.79],
    [-2.25,-6.85,.75,3.91],[2.25,-6.9,.75,2.02],[2.25,-10.09,.75,1.16],
    [.43,-7.24,.44,1.04],[.32,-10.88,.41,1.04],[1.29,-10.15,.22,.21],
    [-1.37,-13.95,1.63,.93],[.25,-13.02,.21,.21],[1.69,-14.1,1.18,.78],
  ],
};

const { sin, cos, PI, hypot } = Math;
const iron='metal:#242226', gold='metal:#bc905a', glow='glow:#ffecd5', ivory='plaster:#f5eee4';
const both=[-1,1], H=2.86, entry=venue.entry;

// A ribbon in local plane coordinates. Tapered seams, drawn metalwork and the tube sign.
function stroke(b, map, color, width, pts, round=false) {
  if(round) {
    const mix=([x,y,w=width],[u,v,r=width],t)=>[x+(u-x)*t,y+(v-y)*t,w+(r-w)*t];
    pts=[pts[0],...pts.slice(1).flatMap((q,i)=>[mix(pts[i],q,.25),mix(pts[i],q,.75)]),pts.at(-1)];
  }
  let prev;
  for (let i=0;i<pts.length;i++) {
    const [u,v,w=width]=pts[i], a=pts[Math.max(0,i-1)], c=pts[Math.min(pts.length-1,i+1)];
    const du=c[0]-a[0], dv=c[1]-a[1], r=w/(2*hypot(du,dv));
    const pair=both.map(s=>map(u+s*r*dv,v-s*r*du));
    if (i) b.quad(color,prev[0],pair[0],pair[1],prev[1]);
    prev=pair;
  }
}

function entrance(b) {
  const arch=(i,r,z)=>[entry+r*cos(PI*i/32),1.81+r*sin(PI*i/32),z];
  for(let i=0;i<32;i++) {
    const a=arch(i,.7,-.062), c=arch(i+1,.7,-.062);
    for (const z of [-.018,-.106]) b.quad(iron,arch(i,.65,z),arch(i+1,.65,z),arch(i+1,.733,z),arch(i,.733,z));
    for (const r of [.65,.733]) b.quad(iron,arch(i,r,-.018),arch(i+1,r,-.018),arch(i+1,r,-.106),arch(i,r,-.106));
    b.quad('glass:#c7e1eb',a,c,[c[0],H,c[2]],[a[0],H,a[2]]);
  }
  b.box(iron,entry,2.79,-.063,3.48,.07,.092);
  b.box(iron,entry,2.49,-.063,.052,.30,.076);
  for (const s of both) {
    const x=entry+1.215*s;
    b.quad('glass:#c7e1eb',[x-.526,0,-.062],[x+.526,0,-.062],[x+.526,H,-.062],[x-.526,H,-.062]);
    for (const u of [.703,1.04,1.708]) b.box(iron,entry+s*u,0,-.064,.066,u<1?1.82:H,.098);
    for(let i=0;i<=5;i++) b.box(iron,entry+s*.865,.359*i,-.064,.32,.052,.08);
    b.box(iron,entry+s*1.38,0,-.063,.65,.062,.088);
    b.rod(iron,[entry+s*.48,2.3,-.063],[entry+s*1.04,2.81,-.063],.039,.039,4);
    // Narrow, gathered apricot curtains behind each tall sidelight.
    for(let i=0;i<14;i++) {
      const p=(j,y,w)=>[entry+s*(1.405+w*(j/14-.5)),y,-.18-.038*(j%2)];
      const silk=i%2?'fabric:#ff9862':'fabric:#ee7142';
      b.quad(silk,p(i,.045,.49),p(i+1,.045,.49),p(i+1,1.43,.144),p(i,1.43,.144));
      b.quad(silk,p(i,1.43,.144),p(i+1,1.43,.144),p(i+1,2.81,.53),p(i,2.81,.53));
    }
    b.box('fabric:#bc4827',entry+s*1.405,1.38,-.198,.164,.094,.069);
  }
  b.floor('fabric:#726d61',entry,-1.27,3.45,2.26,.009);
  // Sepia street scene: stacked facades, arcaded windows and lantern dome.
  const sepia='#685750';
  const mark=(c,w,...p)=>stroke(b,(u,y)=>[c===sepia ? -2.987 : -2.99,y,-.35-u],c,w,p);
  for(const [u,w,y] of [[.28,.41,1.55],[.76,.55,2],[1.34,.59,2.31],[1.91,.54,2.6]]) {
    for(const i of [0,1,2]) mark(sepia,.024,[u-w/2,y-.05*i],[u+w/2,y+.16-.05*i]);
    for(const t of both) {
      const k=u+w*t*.205,r=w*.158;
      mark('#9d8976',.026,[k-r,.57],[k-r,y-.14],[k+r,y-.06],[k+r,.52]);
      for (let h=.65; h<y-.34; h+=.43) {
        mark('#9d8976',.018,[k-r,h],[k+r,h+.012]);
        mark('#9d8976',.014,[k,h],[k,h+.281]);
        mark(sepia,.042,[k-r*.63,h],[k-r*.63,h+.215],[k,h+.292],[k+r*.63,h+.23],[k+r*.63,h]);
      }
    }
    for(let i=0;i<6;i++) mark('#9d8976',.009,[u-w/2+.065*i,y-.136],[u-w/2+.065*i,y-.325]);
    mark(sepia,.04,[u-w/2,.67],[u+w/2,.56]);
  }
  for(let i=-4;i<=4;i++) mark(sepia,.014,[.75+.07*i,2.09],[.75+.053*i,2.28],[.75+.014*i,2.41],[.75,2.61]);
  mark(sepia,.032,[.51,2.246],[1.01,2.246]);
  mark(sepia,.018,[.69,2.399],[.69,2.481],[.81,2.481],[.81,2.399]);
  for(let j=0;j<4;j++) mark(sepia,.013,[.195,.664],[2.12,.51-j*.029]);
  for(let j=0;j<7;j++) mark(sepia,.019,[.287,.678],[.25+j*.127,.424]);
  b.box(iron,-2.971,1.65,-2.55,.058,.65,.116);
  b.rod(glow,[-2.877,1.7,-2.55],[-2.877,2.25,-2.55],.031);
  for(const y of [1.685,2.25]) b.box(gold,-2.913,y,-2.55,.14,.041,.067);
  // Tree tucked between the curtain and engraving.
  b.lathe('stone:#bba58c',-2.67,-.69,0,[[.132,0],[.184,.38],[0,.38]],10);
  for(let i=0;i<6;i++) {
    const x=-2.65+.176*cos(i), z=-.69+.206*sin(i), h=1.44+.37*sin(2*i);
    b.rod('wood:#59412e',[-2.67,.36,-.69],[x,h,z],.016,.005,5);
    for(let j=0;j<9;j++) {
      const u=.18*cos(j*2.39),v=.18*sin(j*2.39), y=h+.1*sin(4*j+i);
      b.quad(j%2?'#507335':'#2c5122',[x,h,z],[x+u-v*.12,y,z+v+u*.12],
        [x+u*1.3,y-.29,z+v*1.3],[x+u+v*.12,y,z+v-u*.12]);
    }
  }
}

// Each pair shares a narrow spine, with separate raked, diamond-stitched backs.
function booth(b,x,z,s) {
  const grey='fabric:#86858a', seam='fabric:#59555a', welt='fabric:#a69e9c';
  const p=(u,y,r=0)=>[x+u,y,z+s*(.212-(y-.46)*.108+r)];
  for(const a of both) for(const d of [.11,.61])
    b.rod('wood:#754b3a',[x+.61*a,0,z+s*d],[x+.61*a,.18,z+s*d],.021,.031,5);
  b.box('fabric:#757379',x,.144,z+s*.352,1.418,.24,.68);
  b.box(grey,x,.375,z+s*.393,1.424,.099,.612);
  b.rod(grey,[x-.695,.443,z+s*.675],[x+.695,.443,z+s*.675],.036,.036,10);
  b.box(grey,x,.37,z+s*.064,1.415,.807,.114);
  // Facets from each button up to the softly raised centre of a padded panel.
  const pad=(u,y,points)=>{
    const peak=p(u,y,.015);
    for(let j=0;j<points.length;j++) {
      const a=points[j], c=points[(j+1)%points.length];
      b.quad(grey,peak,p(...a),p((a[0]+c[0])/2,(a[1]+c[1])/2,.005),p(...c));
    }
  };
  for(let i=-2;i<=2;i++) {
    const u=i*.205;
    pad(u,.802,[[u-.1025,.802],[u,.989],[u+.1025,.802],[u,.615]]);
  }
  for(let i=-1.5;i<2;i++) {
    const u=i*.205,l=u-.1025,r=u+.1025;
    for (const a of both) {
      const edge=a<0?.46:1.173, k=.802+a*.187;
      pad(u,.802+a*.201,[[l,edge],[r,edge],[r,k],[u,.802],[l,k]]);
    }
  }
  b.rod(grey,[x-.695,1.167,z+s*.074],[x+.695,1.167,z+s*.074],.065,.065,8);
  for(const a of both) {
    for(const dir of both) {
      const k=.802+.187*dir, y=dir>0?1.173:.46;
      pad(a*.552,k,[[a*.41,y],[a*.41,k],[a*.5125,.802],[a*.663,.802],[a*.663,y]]);
    }
    b.quad(grey,p(.707*a,.45),p(.707*a,1.17),[x+.707*a,1.17,z+s*.015],[x+.707*a,.45,z+s*.015]);
    b.rod(welt,p(.67*a,.46,-.026),p(.67*a,1.18,-.026),.043,.034,7);
  }
  const thread=(...pts)=>stroke(b,(u,y)=>p(u,y,.007),seam,.006,pts);
  for(const y of [.615,.802,.989]) {
    const mid=y===.802;
    for(let i=0;i<(mid?6:5);i++) {
      const u=(i-(mid?2.5:2))*.205;
      if(!mid) {
        thread([u-.1025,.802],[u,y,.015],[u+.1025,.802]);
        thread([u,y],[u,y<.8?.468:1.174,.003]);
      }
      const ring=(j,r,d)=>p(u+r*cos(j*PI/3),y+r*sin(j*PI/3),d);
      for(let j=0;j<6;j++) b.quad(j<3?seam:welt,ring(j,.023,.008),ring(j+1,.023,.008),ring(j+1,.016,.013),ring(j,.016,.013));
      for(let j=1;j<5;j+=2) b.quad(grey,ring(0,.016,.013),ring(j,.016,.013),ring(j+1,.016,.013),ring(j+2,.016,.013));
    }
  }
}

function chair(b,x,z,s,colour) {
  const cloth='fabric:'+colour;
  b.lathe(cloth,x,z,.394,[[0,0],[.224,0],[.264,.038],[.243,.117],[0,.125]],12,.91);
  for(const a of both) for(const d of both)
    b.rod(iron,[x+.221*a,.003,z+.218*d],[x+.169*a,.428,z+.141*d],.011,.016,5);
  const p=(i,y,r)=>[x+r*sin(i*.32),y,z-s*(.022+r*.84*cos(i*.32))];
  for(let i=-5;i<5;i++) {
    const rim=j=>.892-.125*(j/5)**6;
    for (const r of [.225,.274]) b.quad(cloth,p(i,.46,r),p(i+1,.46,r),p(i+1,rim(i+1),r),p(i,rim(i),r));
    b.quad(cloth,p(i,rim(i),.225),p(i+1,rim(i+1),.225),p(i+1,rim(i+1),.274),p(i,rim(i),.274));
    for(const y of [.646,.774]) b.quad(iron,p(i,y,.28),p(i+1,y,.28),p(i+1,y+.017,.28),p(i,y+.017,.28));
  }
  for(const i of [-5,5]) {
    b.quad(cloth,p(i,.46,.225),p(i,.46,.274),p(i,.767,.274),p(i,.767,.225));
    b.rod(iron,p(i,.775,.28),[x+i*.039,.401,z+s*.162],.01,.012,5);
    b.rod(iron,[x+i*.035,.362,z-.155],[x+i*.035,.362,z+.155],.01,.01,5);
  }
}

function table(b,x,z,w,set=false) {
  for (const a of both) for(const d of both) {
    const u=x+a*w*.294, v=z+d*.254;
    b.rod(iron,[x,.077,z],[u,.034,v],.042,.031,4);
    b.disc('#2e2722',u,v,0,.026,.026,.028,5);
  }
  b.box(iron,x,.064,z,.085,.653,.085);
  b.box(iron,x,.72,z,w,.049,.65);
  b.floor('metal:#75695e',x,z,w-.046,.606,.77);
  if (!set) return;
  b.box('wood:#ba9467',x-.15,.772,z,.172,.084,.085);
  for(const a of both) b.quad('#fffdf3',[x-.193,.85,z],[x-.12,.85,z],[x-.09,.895,z+.03*a],[x-.163,.938,z+.017*a]);
  b.disc('#e3daca',x+.14,z-.095,.772,.103,.103,.017,10);
  b.lathe('glass:#ded7c3',x+.14,z-.095,.789,[[.04,0],[.028,.051],[.041,.103]],10);
  b.disc('#873813',x+.14,z-.095,.792,.029,.029,.063,9);
}

function wallArt(b) {
  // Twilight bands and cut-out shapes of the large painting over the brick dado.
  b.box('brick:#945340',2.987,.02,-7.31,.026,1.37,2.88);
  b.box('#171924',2.987,1.46,-7.31,.026,1.393,2.88);
  const sky=['#ee975a','#c75757','#b36178','#554865','#48688a','#273c66','#172538'];
  for(let i=0;i<sky.length;i++) {
    const p=(j,k)=>[2.971,1.475+.087*k+.05*cos(j*.63)+.04*k*cos(j*.7)/6,-8.75+.36*j];
    for(let j=0;j<8;j++) b.quad(sky[i],p(j,i),p(j+1,i),p(j+1,i+1),p(j,i+1));
  }
  let d=2.97;
  const paint=(c,r,...points)=>{ d-=.0012; stroke(b,(u,y)=>[d,1.48+y,-8.75+u],c,r,points,true); };
  const skin='#f8c997', ink='#151932', red='#b6292b', denim='#92c6d9', smoke='#ffe1a3';
  paint('#8e99a5',.13,[.42,.59,.01],[1.27,.87],[1.87,1.04,.24],[2.72,1.33,.012]);
  paint('#fbdeac',.13,[1.34,.9,.008],[1.72,1.06],[2.68,1.33,.014]);
  paint(ink,.3,[.22,.006],[.22,.45],[.32,.55],[.57,.46]);
  paint('#c69391',.267,[.28,.007],[.27,.456],[.376,.52],[.56,.45]);
  paint('#693c49',.089,[.25,.18],[.65,.36]);
  paint(skin,.138,[.425,.536],[.407,.89]);
  paint('#df8843',.092,[.29,.658],[.414,.628],[.514,.578]);
  paint('#f4ac58',.052,[.181,.283],[.345,.277]);
  paint(ink,.248,[.28,.865],[.358,1.047],[.54,1.039]);
  paint(skin,.239,[.394,1.11],[.505,1.01,.26],[.562,.855],[.555,.794,.12]);
  paint(skin,.092,[.557,1.033],[.701,.98,.014],[.67,.961]);
  paint(skin,.075,[.439,.901],[.342,.955],[.328,.88],[.418,.822]);
  paint(ink,.015,[.502,1.026],[.583,1.039]);
  paint('#ef8065',.17,[.143,.902,.012],[.205,1.113],[.37,1.218],[.51,1.193],[.57,1.14,.014]);
  paint('#ff916b',.061,[.184,1.001],[.47,1.155],[.711,1.227],[.842,1.214,.009]);
  paint('#123978',.306,[.492,.106],[.785,.086],[1.082,.659],[1.127,.629],[1.372,.138],[2.236,.106]);
  paint(denim,.256,[.66,.102],[.826,.11],[1.045,.539,.192]);
  paint(denim,.209,[1.413,.218],[1.67,.115],[2.24,.146],[2.318,.038]);
  paint(skin,.082,[1.361,.177],[1.427,.275],[1.623,.218,.019]);
  paint('#d7ba88',.031,[1.453,.202],[1.525,.46]);
  paint('#eac883',.029,[2.23,.075],[2.446,.081]);
  paint(red,.115,[2.42,.04],[2.485,.17],[2.64,.286],[2.756,.433]);
  paint('#f4e3d1',.059,[2.49,.045],[2.735,.044],[2.788,.285],[2.765,.461]);
  paint('#f8dfc7',.073,[2.54,.075],[2.698,.15],[2.676,.219],[2.617,.182],[2.576,.129]);
  paint(ink,.031,[2.484,.044],[2.451,.193]);
  for(const [u,y,r] of [[1.63,.402,.052],[1.696,.486,.023],[1.124,1.078,.023],[1.137,1.032,.011]])
    paint('#f5deaa',r*1.6,[u,y-r,.008],[u,y],[u,y+r,.008]);
  paint(skin,.111,[.219,.263],[.24,.083],[.64,.339],[.845,.355,.17]);
  paint(ink,.02,[.819,.19],[.835,.621]);
  paint(smoke,.117,[.631,.944,.009],[.81,.941,.024],[.925,.995],[1.043,1.21,.17],[1.225,1.279],[1.469,1.24],
    [1.547,1.152],[1.547,.973,.278],[1.611,.779,.219],[1.771,.712],[1.87,.755],[1.997,.93],[2.058,.936],
    [2.171,.731],[2.316,.716,.058],[2.502,.777,.054],[2.649,.945,.121],[2.79,1.307,.043]);
  paint(smoke,.032,[2.264,.704],[2.282,.803],[2.327,.816],[2.469,.708],[2.394,.672],[2.316,.716]);
  for(const u of [2.231,2.311]) paint(smoke,.049,[u,.59],[u,.638]);
  // Mixed sizes of little prints and reflective gilt plaques further down the wall.
  for(let i=0;i<18;i++) {
    const z=-9.89-.45*(i%9)+.113*sin(2*i), y=(i<9?2.16:1.75)+.112*cos(4*i);
    const w=.155+.067*(1+sin(5*i)), h=.233+.044*cos(i);
    b.box(i%4===0||i===14?gold:'#56463e',2.974,y,z,.044,h,w);
    if(i%4) {
      b.box(['#7b816d','#ad7c57','#d0bfa2'][i%3],2.948,y+.014,z,.009,h-.028,w-.026);
      b.quad('#54453c',[2.941,y+.023,z-w*.36],[2.941,y+.023,z+w*.38],[2.941,y+.142,z+.05],[2.941,y+.075,z]);
    }
  }
  b.box('#242125',2.979,1.72,-9.285,.035,.752,.516);
  for(let i=0;i<8;i++) b.box('#b4a482',2.957,2.258,-9.46+i*.05,.01,.101-.012*(i%3),.028);
  b.box('metal:#555248',2.954,1.813,-9.29,.012,.335,.373);
  b.box('glow:#85c9f5',2.969,1.295,-8.222,.015,.048,.686);
  b.box('glow:#efbffb',2.969,1.295,-6.89,.015,.048,1.943);
}

function pier(b,x,z) {
  b.box('metal:#736557',x,0,z,.406,H,.406);
  for(const side of both) for(const cross of both) {
    const face=(u,y,r=.205)=>cross<0?[x+side*r,y,z+u]:[x+u,y,z+side*r];
    for(let i=0;i<6;i++) {
      const y=.244+i*.47;
      b.quad(i<2?'metal:#716359':'metal:#e4cfa8',face(-.202,y),face(0,y+.23),face(.202,y),face(0,y-.23));
      stroke(b,(u,v)=>face(u,v,.209),'metal:#ffedc5',.022,[[0,y+.23],[.2,y],[0,y-.23],[-.2,y],[0,y+.23]]);
    }
  }
}

function service(b) {
  b.box('#211e1d',1.646,0,-14.847,2.704,H,.064);
  b.box('wood:#85614f',-.63,0,-13.35,1.81,.91,.64);
  b.box('stone:#b89a84',-.63,.91,-13.35,1.84,.045,.67);
  b.box('wood:#bd8b68',-.625,.954,-13.643,1.797,.579,.071);
  b.box('metal:#696360',-2.036,0,-13.465,.995,2.51,.825);
  b.box('#343131',-2.744,0,-14.743,.489,2.184,.175);
  b.box('metal:#6c6259',-.525,2.452,-13.468,2.226,.392,.775);
  b.box('glow:#c8f2ff',-.736,2.396,-13.806,1.49,.065,.114);
  b.box('metal:#837e77',-.819,1.733,-14.506,1.463,.044,.46);
  b.box('metal:#514f50',-.055,1.534,-14.234,.476,.758,.504);
  for(let i=0;i<8;i++) {
    b.lathe(['metal:#bdc4b8','#41534a','#ba9e56'][i%3],-1.42+.135*i,-14.336,1.777,
      [[.044,0],[.052,.124],[.025,.17],[.023,.21+.061*sin(i)],[0,.21+.061*sin(i)]],7);
  }
  b.lathe(gold,-1.23,-13.288,.953,[[.114,0],[.082,.054],[.074,.34],[.126,.367],[.112,.483],[.022,.515],[0,.55]],12);
  for(const s of both) {
    b.rod(gold,[-1.23+s*.066,1.137,-13.288],[-1.23+s*.136,1.218,-13.288],.012);
    b.rod('#3b2920',[-1.23+s*.136,1.218,-13.288],[-1.23+s*.088,1.326,-13.288],.013);
  }
  b.rod(gold,[-1.23,1.123,-13.22],[-1.23,1.123,-13.134],.015);
  b.disc(gold,-1.23,-13.136,1.094,.013,.013,.074,6);
  b.ball('#272324',-1.23,1.172,-13.135,.018,.02,.018,6);
  b.box('metal:#a6814c',-.42,.957,-13.287,.582,.19,.276);
  b.box('#2e2723',-.42,1.148,-13.287,.47,.088,.178);
  b.box('glow:#84afcd',-.46,1.166,-13.191,.206,.051,.011);
  for (let j=0;j<3;j++) {
    b.disc('#eeeada',-.886,-13.167,.955+j*.025,.083,.083,.021,10);
    b.box(['#7b3735','#403d76','#6e5233'][j],-.56+j*.103,1.24,-13.316,.099,.063+j*.012,.082);
  }
  for(const x of [1.23,2.21]) {
    b.box('fabric:#92816e',x,.115,-14.583,.925,.962,.317);
    b.box('fabric:#b09980',x,.19,-14.242,.845,.286,.647);
    b.box('fabric:#ab9480',x,.472,-14.369,.685,.465,.126);
    for (const s of both) {
      b.box('fabric:#9f8875',x+s*.401,.388,-14.165,.096,.382,.531);
      b.rod('wood:#61442e',[x+s*.388,0,-13.995],[x+s*.388,.195,-13.995],.019,.032,5);
    }
  }
  table(b,1.731,-13.594,1.139);
  // Amber outline of the hookah: water base, stem, bowl, and coiling hose.
  const tube=(...p)=>stroke(b,(u,y)=>[1.67+u,1.735+y,-14.79],'glow:#ffa641',.046,p,true);
  tube([-.086,.232],[-.182,.16],[-.201,.077],[-.141,.036],[.126,.036],[.185,.104],[.16,.183],[.059,.234],[.023,.557]);
  tube([-.092,.24],[-.052,.276],[-.025,.553],[-.129,.594],[-.123,.628],[.101,.628],[.112,.598],[.023,.557]);
  tube([-.041,.627],[-.072,.724],[.049,.724],[.011,.623]);
  tube([.025,.387],[.163,.517],[.248,.537],[.284,.489],[.239,.389],[.128,.301],[-.061,.235],[-.265,.123],[-.289,.033],[-.199,-.026],[.167,-.026],[.319,.027]);
}

function lighting(b) {
  b.disc(iron,entry,-1.359,2.789,.137,.137,.071,12);
  for(let i=0;i<6;i++) {
    const t=i*PI/3, x=entry+.613*cos(t),z=-1.359+.613*sin(t);
    b.rod(iron,[entry,2.792,-1.359],[x,2.732,z],.017,.017,5);
    b.ball(glow,x,2.723,z,.056,.049,.054,6);
  }
  for (const [x,z] of [[-2.22,-5.66],[-2.22,-7.68],[-2.22,-9.7],[2.23,-8.59]]) {
    b.box('wood:#ae8563',x,2.817,z,1.168,.041,.087);
    for(const s of both) {
      const u=x+s*.365;
      b.rod(gold,[u,2.29,z],[u,2.82,z],.006,.006,5);
      b.disc(gold,u,z,2.229,.042,.042,.071,8);
      b.ball(glow,u,2.178,z,.073,.078,.073,8);
    }
  }
  for(const z of [-3.822,-12.272]) {
    b.box('#dfd9ce',-.464,2.834,z,.601,.026,.498);
    for(let i=0;i<7;i++) b.box('#99918a',-.464,2.827,z-.193+i*.063,.514,.009,.019);
  }
  b.box('#f5eee7',-2.882,2.29,-7.32,.237,.342,1.155);
  b.box('#423d3d',-2.756,2.319,-7.32,.021,.068,1.004);
  b.box('#fffcfc',-2.739,2.32,-7.32,.031,.013,1.002);
  for(const t of [.4,.4+PI/2]) b.rod('metal:#acadaa',[1.28+cos(t),2.82,-10.15+sin(t)],[1.28-cos(t),2.82,-10.15-sin(t)],.014,.014,4);
}

export function draw(b) {
  b.box('stone:#b8a89b',0,-.091,-7.5,6.24,.091,15);
  for(let i=-4;i<=4;i++) b.floor('#82786e',i*.66,-7.49,.006,14.95,.002);
  for(let i=1;i<=22;i++) b.floor('#82786e',0,-i*.66,6,.006,.003);
  b.box('plaster:#555157',0,H,-7.5,6.24,.14,15);
  b.box(ivory,0,0,-14.94,6.24,H,.12);
  b.box(ivory,1.74,0,-2.16,2.52,H,4.32);
  for(const s of both) {
    b.box(ivory,s*3.06,0,-7.44,.12,H,14.88);
    b.box('#342d2a',s*2.99,0,-7.44,.031,.092,14.88);
    const z=s>0?-9.62:-7.659, l=s>0?10.519:9.848;
    b.box('#faf5e8',s*2.945,1.355,z,.11,.119,l);
    b.box('glow:#fff8f1',s*2.932,1.32,z,.06,.035,l);
    b.quad('glow:#ebe5da',[s*2.994,1.287,z-l/2],[s*2.994,1.287,z+l/2],[s*2.994,1.354,z+l/2],[s*2.994,1.354,z-l/2]);
  }
  entrance(b);
  // Cable loops on the left return; slatted trailing planter on the opposite side.
  b.box(iron,-2.941,1.733,-3.66,.103,.304,.177);
  for(let i=0;i<3;i++) stroke(b,(u,v)=>[-2.887+.002*i,v,-3.69+u],iron,.011,Array.from({length:15},(_,j)=>[(.095+.019*i)*cos(.541*j+i),1.718+.15*sin(.541*j+i)]));
  b.box('#f5efe3',.447,1.355,-2.48,.085,.119,3.682);
  b.box(glow,.447,1.335,-2.48,.054,.021,3.682);
  for(let i=0;i<5;i++) b.box('wood:#90603d',.371,.402+i*.068,-2.45,.218,.048,3.31);
  b.box('#52722e',.365,.734,-2.45,.222,.102,3.32);
  for(let i=0;i<41;i++) {
    const z=-.827-.081*i;
    b.quad(i%3?'#3e5a1d':'#7b9439',[.239,.56+.171*sin(i),z],[.21,.798,z-.061],[.361,.904+.03*sin(i),z],[.221,.772,z+.04]);
  }
  for(let i=0;i<12;i++) {
    const z=-.94-.29*i;
    for (let j=0;j<4+3*sin(i);j++) {
      const x=.219+.018*cos(j+i), y=.726-.052*j;
      b.quad(j%2?'#627934':'#345023',[x,y,z],[x-.034,y+.026,z+.028],[x-.016,y-.078,z],[x+.01,y-.03,z-.023]);
    }
  }
  for(let i=0;i<4;i++) {
    const z=-3.64-2.02*i;
    table(b,-2.224,z,1.195,i===1);
    booth(b,-2.236,z-.996,1);
    if(i) booth(b,-2.236,z+.996,-1);
  }
  chair(b,-2.609,-3.236,-1,'#933d35');
  chair(b,-1.936,-3.245,-1,'#34303c');
  for(const z of [-5.89,-7.91]) {
    table(b,2.237,z,1.202);
    for(const s of both) booth(b,2.236,z-.996*s,s);
  }
  for(const [x,z] of [[.43,-7.24],[.32,-10.88],[2.263,-10.09]]) {
    table(b,x,z,.757,x!==2.263);
    chair(b,x,z+.721,-1,x===.43?'#8e3841':x===.32?'#b05a36':'#576449');
    chair(b,x,z-.721,1,x===.43?'#c16b40':x===.32?'#252d42':'#a58c77');
  }
  b.disc(iron,.046,-7.59,0,.104,.104,.64,9);
  b.rod('glow:#674cff',[-.057,.132,-7.58],[-.057,.594,-7.58],.012,.012,5);
  wallArt(b);
  pier(b,.25,-13.02);
  pier(b,1.29,-10.15);
  service(b);
  lighting(b);
}
