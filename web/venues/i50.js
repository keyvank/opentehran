// Haft Khan, 114 Somayyeh, Tehran. The shorter name in Ketab-e Avval
// (09f8f) and the long one on Balad share the very same entrance photo.
const pi = Math.PI, { sin, cos } = Math, X = -.3, Z = -6.35;
const point = (r, y, a) => [X + r*cos(a), y, Z + r*sin(a)];
const columns = Array.from({length: 8}, (_, i) => point(3.1, 0, i*pi/4));
const tables = [[-3.25,-10.98,0],[0,-10.98,0],[3.25,-10.98,0],
  [-4.59,-4.24,1],[-4.59,-7.77,1],[4.59,-4.24,1],[4.59,-7.77,1]];

export const venue = {
  name: 'Haft Khan Restaurant', fa: 'رستوران هفت خوان',
  photos: [
    'https://avval.ir/profile/09f8f/رستوران-هفت-خوان', // crop of entrance
    'https://balad.ir/p/57IkA5imYYiwtA/gallery', // poi_photo-362454 frontage, 362453 dining room
  ],
  observed: 'Avval lists رستوران هفت خوان at 114 Somayyeh past Mofatteh in Iranshahr; all five phone numbers and façade match Balad’s هفت خوان شاندیز. Brick round-ended sign, turquoise stripe, diamond tile piers, arched red lights over wood glazing. Inside: fluted pool and carved tier fountain under a painted ribbed dome, marble columns, lit landscape arches and meander frieze.',
  estimated: 'Likely duplicate of i51: the older map pin is 61 m north along Mojdehi. Focus here is the fountain hall. Room orientation, perimeter, cropped right windows, seating count and dimensions inferred; open doors, simplified relief scenes in place of the paintings.',
  width: 11.6, depth: 12.5, entry: 1.32, eye: [-2.09,-2.31,.006], aim: [.32,Z],
  solids: [[0,-12.36,5.8,.14],[-5.68,-6.7,.12,5.8],[5.68,-6.7,.12,5.8],
    [-2.64,-1.18,3.16,.29],[3.96,-1.18,1.84,.29],[.54,-1.88,.085,.41],[2.1,-1.88,.085,.41],
    [X,Z,1.51,1.51], ...columns.map(([x,,z]) => [x,z,.2,.2]),
    ...tables.map(([x,z,s]) => [x,z,s ? .98 : .77,s ? .77 : .98])],
};

export function draw(b, sign) {
  const brick = 'brick:#9d5640', wood = 'wood:#48291e', amber = 'wood:#926039', ebony = 'wood:#26191a';
  const cream = 'plaster:#ffebc5', lime = 'stone:#efcf97', gilt = 'metal:#ce934d', bronze = 'metal:#563627';
  const marble = 'stone:#af7445', light = 'glow:#fff1b9', coal = 'metal:#2e2422';
  const box = (...a) => b.box(...a), quad = (...a) => b.quad(...a);
  const line = (k,a,c,r,n=5) => b.rod(k,a,c,r,r,n);
  const strip = (k,n,p) => {
    for (let i=0; i<n; i++) quad(k,p(i/n,0),p((i+1)/n,0),p((i+1)/n,1),p(i/n,1));
  };
  box('stone:#e7c591',0,-.17,-6.25,11.6,.17,12.5);
  box(brick,0,0,-12.4,11.6,3.56,.2);
  for (const s of [-1,1]) box(brick,s*5.7,0,-6.6,.2,3.56,11.4);

  // Court-facing joinery. The blue strip sits between two soldier courses.
  box(brick,0,2.49,-1.19,11.6,1.48,.57);
  box('#3a9d9b',0,2.602,-.9,11.6,.081,.026);
  box(brick,0,3.97,-1.19,11.6,.11,.6);
  // Tangential quarter-circles with a long flat centre between them.
  const end = (s,t,r,d) => [.4+s*(2.64+r*sin(t*pi/2)),2.79+r*cos(t*pi/2),d];
  const panel = 'stone:#af8065';
  box(panel,.4,2.79,-.878,5.28,1.04,.065);
  box(brick,.4,3.83,-.825,5.28,.135,.16);
  for (const s of [-1,1]) {
    strip(panel,12,(t,h) => {const a=end(s,t,1.04,-.845); if (!h) a[1]=2.79; return a;});
    strip(wood,12,(t,h) => end(s,t,1.04,-.905+.162*h));
    strip(brick,12,(t,h) => end(s,t,1.04+.135*h,-.743));
    strip(brick,12,(t,h) => end(s,t,1.175,-.905+.162*h));
  }
  for (const [x,y,w,h,fa] of [[-1.89,3.19,1.27,.55,'شاندیز'],[.47,3.32,2.79,.96,'هفت خوان'],[2.97,3.14,1.69,.55,'رستوران']])
    for (const d of [0,1]) sign(x+.035*d,y+.048*d,-.812+.018*d,w,h,fa,'','transparent',d?'#ffe9b8':'#321d16',0);
  for (const [x,w,n] of [[-5.5,.6,1],[-1.39,.46,1],[-.045,1.01,2],[2.43,.5,1],[5.51,.58,1]]) {
    box(brick,x,0,-1.182,w,2.49,.556);
    box('#28354b',x,.11,-.895,.244*n,2.38,.025);
    for (let j=0;j<n;j++) for (let i=0;i<10;i++) {
      const u=x+.244*(j-(n-1)/2), v=.23+i*.238;
      for (const [r,k] of [[.118,'#e5dbc0'],[.082,(i+j)%2?'#e7b54f':'#599eae'],[.046,'#2d4d69'],[.023,'#ffecb4']]) {
        const z=-.871-r*.085;
        quad(k,[u-r,v,z],[u,v+r,z],[u+r,v,z],[u,v-r,z]);
      }
    }
    line(coal,[x,2.34,-.9],[x,2.4,-.562],.034);
    b.lathe(coal,x,-.56,2.32,[[.02,0],[.14,.08],[.085,.13],[.07,.42],[.129,.42],[.06,.47],[.02,.54]],8);
    b.lathe(light,x,-.56,2.45,[[.12,0],[.148,.06],[.093,.29]],8);
  }
  for (const [left,w,n] of [[-5.2,3.58,4],[-1.16,.61,1],[2.68,2.54,3]]) {
    const c=left+w/2;
    box(brick,c,0,-1.16,w,.154,.51);
    box(wood,c,.154,-1.35,w,.302,.13);
    box('glass:#9d9284',c,.456,-1.37,w,1.63,.022);
    box(wood,c,2.086,-1.36,w,.404,.12);
    for (let i=0;i<n;i++) {
      const x=left+(i+.5)*w/n;
      box(amber,x,.196,-1.274,.41,.193,.03);
      for (const s of [-1,1]) {
        box(amber,x+s*w/n*.435,.154,-1.324,.084,2.336,.167);
        box(wood,x+s*.131,.437,-1.31,.039,1.673,.094);
      }
      strip(i%2?'#aa3322':'#702e27',8,(t,h) => [x+.12*cos(pi*t),2.087+h*.12*sin(pi*t),-1.29]);
      strip(amber,8,(t,h) => [x+(.12+h*.038)*cos(pi*t),2.087+(.12+h*.038)*sin(pi*t),-1.265]);
    }
    for (const y of [.435,2.056]) box(amber,c,y,-1.28,w,.04,.06);
  }
  b.floor('fabric:#762c24',1.32,-1.31,1.53,2.6,.008);
  box(wood,1.32,2.355,-1.309,1.72,.135,.263);
  for (const s of [-1,1]) {
    const x=1.32+s*.79;
    b.floor('fabric:#efce9b',1.32+s*.61,-1.31,.069,2.6,.013);
    box(wood,x,0,-1.29,.138,2.49,.36);
    box('glass:#967f63',x,0,-1.86,.04,2.36,.826);
    for (const y of [0,1.89]) box(amber,x,y,-1.86,.092,.47,.826);
    for (const z of [-2.23,-1.86,-1.49]) {
      box(amber,x,.47,z,.093,1.42,.09);
      for (const y of [.31,2.04]) b.ball(bronze,x-s*.043,y,z,.022,.07,.07,6);
    }
    line(bronze,[x-s*.09,.86,-2.18],[x-s*.09,1.26,-2.18],.035);
  }

  // Small-scale painted scenes. The same horse silhouette is used in the
  // river landscape and in the hunting scenes between the ribs overhead.
  function horse(p,k) {
    const q=(...a)=>quad(k,...a.map(([u,v])=>p(u,v)));
    q([0,.42],[.52,.32],[.73,.54],[.16,.67]);
    q([.49,.49],[.68,.46],[.82,.85],[.7,.89]); q([.7,.88],[.76,.75],[1,.65],[.9,.8]);
    q([.07,.53],[.17,.48],[.03,.22],[-.16,.04]); q([.11,.48],[.23,.36],[.32,.01],[.25,.04]);
    q([.52,.4],[.63,.44],[.93,.19],[.94,.09]); q([.51,.36],[.59,.37],[.54,0],[.48,.07]);
    q([.15,.63],[.02,.55],[-.23,.29],[-.13,.53]);
  }
  function scene(p,j) {
    const hills=(k,v,a,d) => strip(k,9,(t,h)=>p(t,h*(v+a*sin(t*9+j)+.046*sin(t*26+2*j)),d));
    hills(j%3?'#dda85c':'#94b2bc',.48,.085,.004);
    hills(j%2?'#9b522a':'#748051',.34,.09,.009);
    hills(j%2?'#663c29':'#374d43',.2,.056,.014);
    for (let i=0;i<6;i++) {
      const x=.09+(j%2?.74:0)+i*.019, y=.21+.05*sin(i*7), h=.16+.15*cos(i*8);
      const d=.016+i*.0017;
      quad(i%2?'#37432c':'#627039',p(x-.051,y,d),p(x+.012,y+h,d),p(x+.04,y+h*.63,d),p(x+.061,y,d));
    }
    if (!j) {
      strip('#96b7af',9,(t,h)=>p(.52+.128*sin(t*8)+(.5-h)*(.39-.31*t),.4*t,.026));
      for (const s of [0,1]) horse((u,v)=>p(.4+.12*s+.104*u,.059+.08*s+.174*v,.032+s*.008),s?'#654133':'#56342b');
    } else {
      const a=(u,v,d=.029)=>p(j%2?1-u:u,v+.042*sin(j),d);
      horse((u,v)=>a(.28+.51*u,.085+.432*v), j%3?'#3c2923':'#f2cc8c');
      quad(j%2?'#b83420':'#225461',a(.38,.343,.033),a(.53,.299,.033),a(.598,.606,.033),a(.51,.647,.033));
      quad('#422922',a(.51,.635,.036),a(.58,.613,.036),a(.625,.705,.036),a(.548,.746,.036));
      quad('#ffe195',a(.489,.624,.038),a(.526,.578,.038),a(.74,.52,.038),a(.692,.568,.038));
    }
  }
  // Gilded key course, illuminated ogee frames, lattices and fanlights.
  for (const side of [-1,0,1]) {
    const p=(u,y,d=.01)=>side ? [side*(5.6-d),y,-6.84+u] : [u,y,-12.3+d];
    const rect=(k,l,r,v,h,d)=>quad(k,p(l,v,d),p(r,v,d),p(r,h,d),p(l,h,d));
    rect(lime,-5.45,5.45,0,1.28,.025);
    rect(gilt,-5.45,5.45,1.066,1.278,.032);
    rect(cream,-5.45,5.45,1.088,1.256,.035);
    for (let x=-5.44;x<5.43;x+=.32) {
      const key=(a,c,f,g)=>rect('#895837',x+a,x+c,1.1+f,1.1+g,.043);
      key(0,.224,0,.027); key(.197,.224,.027,.093); key(.099,.197,.066,.093);
      key(.052,.08,.048,.145); key(.08,.318,.118,.145); key(.291,.318,0,.118);
    }
    for (const [x,w] of [[-4.34,1.23],[-1.05,4.24],[2.6,1.21],[4.36,1.21]]) {
      const arch=(u,r,d) => p(x+(w/2+r)*cos(pi*u),1.955+(.695+r)*sin(pi*u)+.285*(1-Math.abs(2*u-1))**6,d);
      const border=(k,r,l,d)=>{
        strip(k,16,(t,h)=>arch(t,r+l*h,d));
        for (const s of [-1,1]) rect(k,x+s*(w/2+r),x+s*(w/2+r+l),1.28,1.955,d);
      };
      strip(w>2?'#f4ddb3':'glow:#9461c9',16,(t,h)=>{const a=arch(t,0,.05); if (!h) a[1]=1.275; return a;});
      border(gilt,0,.074,.06); border(light,.074,.033,.059); border(wood,.107,.079,.055);
      if (w>2) scene((u,v,d)=>p(x+w*(u-.5),1.28+v*1.57,.052+d),side===1?3:0);
      else {
        rect(ebony,x-w/2,x+w/2,1.28,2.16,.087);
        for (let i=-3;i<=3;i++) {
          line(amber,p(x+i*.151,1.29,.1),p(x+i*.151,2.15,.1),.012,4);
          line(wood,p(x,2.16,.105),arch(.5+i*.128,0,.105),.018,4);
        }
        for (let i=0;i<5;i++) rect(amber,x-w/2,x+w/2,1.36+i*.173,1.38+i*.173,.106);
      }
    }
    for (const x of [-3.61,1.55,3.48]) {
      const [u,,v]=p(x,0,.209);
      line(bronze,p(x,1.922,0),p(x,2.024,.209),.026);
      b.lathe(gilt,u,v,1.971,[[.031,0],[.136,.09],[.074,.12]],6);
      b.lathe(light,u,v,2.079,[[.087,0],[.123,.134],[.001,.239]],6);
    }
  }

  // Eight veined round columns with cream arch soffits supporting the cupola.
  function arch(a,c) {
    const t=Math.atan2(c[2]-a[2],c[0]-a[0]);
    const f=(u,v,d)=>[a[0]+u*(c[0]-a[0])-d*sin(t),2.742+.405*sin(u*pi)+v,a[2]+u*(c[2]-a[2])+d*cos(t)];
    for (const d of [-.155,.155]) {
      strip(cream,10,(u,h)=>{const p=f(u,0,d); if (h) p[1]=3.4; return p;});
      strip(bronze,10,(u,h)=>f(u,.033*h,d*1.02));
    }
    strip(lime,10,(u,h)=>f(u,0,(h-.5)*.31));
  }
  columns.forEach(([x,,z],i)=>{
    box(lime,x,0,z,.42,.071,.42); box(marble,x,.071,z,.354,.058,.354);
    b.lathe(marble,x,z,.129,[[.159,0],[.127,.075],[.13,2.467],[.188,2.556]],12);
    for (let j=0;j<7;j++) strip(j%2?'#dca366':'#884a2f',6,(u,h)=>{
      const a=j*.898+.16*sin(j*5+u*14)+h*(.094+.055*cos(j+u*20));
      return [x+.131*cos(a),.21+2.386*u,z+.131*sin(a)];
    });
    for (const y of [2.609,2.701]) box(lime,x,y,z,.401,.052,.401);
    box(gilt,x,2.661,z,.431,.04,.431);
    arch(columns[i],columns[(i+1)%8]);
    if (!(i%2)) arch(columns[i],i%4?[x,0,i===2?-1.4:-12.29]:[i?-5.58:5.58,0,z]);
  });
  // Square ceiling to round springing. Twelve tapered fresco fields.
  for (const [x,z,w,d] of [[-4.55,Z,2.1,6.4],[4.25,Z,2.7,6.4],[0,-10.925,11.2,2.75],[0,-2.305,11.2,1.69]])
    box(wood,x,3.378,z,w,.18,d);
  for (const x of [-4.47,4.35]) for (let i=0;i<6;i++) for (let j=0;j<3;j++)
    b.floor(['glow:#c08832','glow:#674d8d','glow:#ad5039'][(i+j*2)%3],x+.57*(j-1),-10.74+i*.732,.518,.672,3.363);
  strip(cream,48,(u,h)=>{const a=u*2*pi; return point(h?3.2/Math.max(Math.abs(sin(a)),Math.abs(cos(a))):2.73,3.378,a);});
  const spin=(k,y,profile,n=32)=>b.lathe(k,X,Z,y,profile,n);
  spin(light,3.295,[[2.701,0],[2.701,.046]],48);
  spin(bronze,3.27,[[2.809,0],[2.697,.022],[2.697,.031]],48);
  for (let j=0;j<12;j++) {
    const a=pi*(j+.5)/6, l=point(2.862,3.36,a), r=point(2.862,3.36,a+pi/6);
    const p=(u,v,d=0)=>[X+((1-u)*l[0]+u*r[0]-X)*(1-.55*v),3.36+1.135*v-d,Z+((1-u)*l[2]+u*r[2]-Z)*(1-.55*v)];
    quad('glow:#ffedc5',p(0,0),p(1,0),p(1,1),p(0,1));
    scene(p,j%4 ? j : 0);
    quad(cream,p(0,1),p(1,1),point(.24,4.79,a+pi/6),point(.24,4.79,a));
    line(amber,p(0,0),p(0,1),.052); line(gilt,p(0,1),point(.24,4.79,a),.032);
  }
  spin(wood,3.39,[[2.91,0],[1.33,1.16],[.27,1.46],[.001,1.46]],24);
  spin(gilt,4.748,[[.001,0],[.28,0],[.28,.07]],12);
  line(coal,point(0,4.78,0),point(0,3.48,0),.036);
  spin(light,3.026,[[.001,0],[.442,.052],[.615,.171],[.616,.242],[.001,.242]],20);
  spin(bronze,3.047,[[.058,0],[.36,.009],[.63,.16],[.65,.217],[.609,.25]],16);
  for (let i=0;i<10;i++) {
    const a=pi*i/5;
    line(bronze,point(.05,3.65,a),point(.67,3.23,a),.019);
    b.ball(light,...point(.655,3.3,a),.058,.096,.058,5);
  }

  // Ribbed teal pool, scalloped stone tazzas and flowers on the coping.
  spin('tile:#244952',0,[[1.506,0],[1.506,.265],[1.254,.265],[1.254,.19]],64);
  for (let i=0;i<96;i++) strip('#b2a987',1,(t,h)=>point(1.508,h*.255,(i+t*.142)*pi/48));
  spin(marble,.235,[[1.51,0],[1.54,.043],[1.54,.077],[1.51,.096],[1.244,.096],[1.244,0]],48);
  b.disc('#194443',X,Z,.18,1.26,1.26,.049,48);
  for (let i=0;i<28;i++) strip(i%2?'#7b9581':'#c6b97a',4,(t,h)=>point(.33+(i%9)*.097+h*.013,.233,i*2.35+t*.29));
  spin(marble,.228,[[.286,0],[.286,.066],[.181,.119],[.216,.256],[.118,.49],[.13,.623],[.234,.684],[.166,.89],[.106,1.03],[.15,1.16],[.092,1.32],[.112,1.65],[.076,1.82],[.119,2.06],[.061,2.164]],16);
  for (const [y,r,n] of [[1.07,.742,24],[1.746,.471,20],[2.287,.244,14]]) {
    // Alternate the radius and crest of each petal; use the carved surface
    // itself as the bowl, keeping the recesses open down to the stem.
    const profile=[[.166,-.53],[.71,-.35],[.944,-.148],[1,0],[.909,.018],[.145,-.057]];
    const f=(t,j)=>{
      const lobe=sin(pi*t)**2, [u,v]=profile[j];
      return point(r*(u+(j>0&&j<5?.047*lobe:0)),y+r*(v+(j===3||j===4?.073*lobe:0)),t*2*pi/n);
    };
    for (let j=0;j<5;j++) {
      const k=['stone:#81472a','stone:#975a37',marble,gilt,'stone:#a5734e'][j];
      strip(k,n*2,(t,h)=>f(n*t,j+h));
    }
  }
  spin(marble,2.31,[[.062,0],[.112,.105],[.069,.199],[.104,.219],[.001,.227]],14);
  for (let i=0;i<5;i++) {
    const [x,,z]=point(1.399,0,i*pi*.4+.24);
    b.lathe('metal:#1b2228',x,z,.331,[[.063,0],[.093,.135],[.054,.218],[.087,.252]],8);
    for (let j=0;j<10;j++) {
      const u=x+.104*sin(j*7),v=z+.109*cos(j*7),h=.73+.068*sin(j*21);
      quad('#294530',[x-.03,.55,z],[u-.078,h-.025,v],[u,h+.03,v+.03],[x+.03,.55,z]);
      if (j%2) b.disc(i%2?'#f4dfb6':'#9e353f',u,v,h,.058,.055,.048,6);
    }
  }
  for (const [x,z,s] of tables) {
    const seat=(u,h,v)=>[x+(s?v:u),h,z+(s?u:v)];
    const plank=(k,u,h,v,w,a,d)=>box(k,...seat(u,h,v),s?d:w,a,s?w:d);
    plank(ebony,0,.71,0,1.48,.066,.81);
    for (const m of [-1,1]) for (const n of [-1,1]) {
      plank(wood,.637*m,0,.323*n,.07,.71,.07);
      const u=.36*m,v=.693*n;
      plank('fabric:#422327',u,.409,v,.454,.077,.438);
      for (const j of [-.192,.192]) for (const r of [-1,1])
        line(ebony,seat(u+j,0,v+n*r*.196),seat(u+j,r===1?.975:.44,v+n*r*.177),.033,4);
      strip(ebony,6,(t,h)=>seat(u+.404*(t-.5),.861+.122*h+.064*sin(t*pi),v+.176*n));
      for (const j of [-.12,0,.12]) line(ebony,seat(u+j,.454,v+.176*n),seat(u+j*.64,.941,v+.176*n),.021,4);
    }
  }
}
