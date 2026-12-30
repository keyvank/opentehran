// The coordinate is the old Iranshahr café (OSM node 4778118298).
const mid = -.78;
export const venue = {
  name: 'Andorra coffee', fa: 'کافه آندورا',
  // Behtarino, Iranshahr guide, item 1, image /media/blog/93/behtarino2.jpg.
  photos: ['https://behtarino.com/r/کافه-و-کافی-شاپ/تهران/ایرانشهر'],
  observed: 'Behtarino captions this room کافه آندورا, 57 Iranshahr St, Tehran, matching the name, street and number at the roster pin. Low brick vaults and beams, three deep window recesses with green joinery, potted vines, blue lamp with a pink shade, two fringed red pendants, three tables and mixed chairs.',
  estimated: 'Historical interior only. Andorracafe.ir now gives No. 5 Bagheri Ghasrodashti; both Balad listings are on that lane, 1.18 km north. Dimensions from the table tops and masonry courses. Windows assumed street-facing; side entry, name panel, floor, rear extent and lower chair frames inferred.',
  width: 7.04, depth: 4.8, entry: 2.66,
  eye: [mid, -3.29, -.022], aim: [mid, 0],
  solids: [[0,-4.72,3.52,.08], [-3.44,-2.32,.08,2.32], [3.44,-2.32,.08,2.32],
    [mid,-.24,2.58,.24], [1.88,-1.01,.08,1.01], [1.97,-.11,.03,.11], [3.35,-.11,.03,.11],
    [1.11,-1.08,.67,.47], [1.27,-1.6,.24,.22], [-.51,-1.05,.78,.46], [-.51,-1.6,.24,.23],
    [-2.04,-1.01,.83,.44]],
};

export function draw(b, sign) {
  // u runs rightward in the photograph, v is distance in from the street.
  const P = (u,y,v) => [mid-u,y,-v], {sin,cos,PI} = Math;
  const box = (k,u,y,v,w,h,d) => b.box(k,...P(u,y,v),w,h,d);
  const turn = (k,u,v,y,p,n=12) => b.lathe(k,mid-u,-v,y,p,n);
  const brick = 'brick:#cba181', lintel = 'wood:#837863', iron = 'metal:#292427',
    green = 'wood:#43593b', light = 'wood:#65764b', brass = 'metal:#b88954';
  b.box('concrete:#998271',0,-.12,-2.4,7.04,.12,4.8);
  b.box('plaster:#c6ac93',0,2.56,-2.4,7.04,.14,4.8);
  b.box('plaster:#bfa58b',0,0,-4.72,7.04,2.56,.16);
  for (const x of [-3.44,3.44]) b.box(brick,x,0,-2.32,.16,2.56,4.64);
  b.box(brick,1.88,0,-1.01,.16,2.56,2.02);
  b.box(brick,2.66,2.22,-.178,1.4,.34,.32);
  for (const x of [1.98,3.34]) b.box(green,x,0,-.11,.04,2.22,.19);
  b.box(green,2.66,2.16,-.11,1.32,.06,.19);
  b.box(green,2.66,2.26,-.013,1.18,.255,.026);
  sign(2.66,2.39,.003,1.08,.223,'کافه آندورا','','transparent','#f7e5c4');

  // Pale joints and irregular thin, flat brick faces on the sill wall.
  const clay = ['#b5896a','#c89f80','#bd9576','#c49772','#d0a785','#b98d6a'];
  function masonry(left,right,first,last) {
    const h = (last-first)*.062;
    box(brick,(left+right)/2,first*.062,.23,right-left,h,.46);
    box('plaster:#dbbea1',(left+right)/2,first*.062,.461,right-left,h,.003);
    for (let j=first;j<last;j++) {
      for (let i=0,x=left-(j%2)*.106;x<right-.01;i++,x+=.212) {
        const l=Math.max(x,left)+.004, r=Math.min(x+.212,right)-.004;
        const v=.469+.003*sin(14*i+39*j), y=j*.062+.005, t=y+.052+.002*sin(i+6*j);
        b.quad('stone:'+clay[(i*13+j*17+i*j)%6],P(l,y,v),P(r,y,v),P(r,t,v),P(l,t,v));
        b.quad('#986e51',P(l,y,v),P(r,y,v),P(r,y,.462),P(l,y,.462));
      }
    }
  }
  masonry(-2.58,2.58,0,18);
  for (const s of [-1,1]) for (const u of [1.2,2.38]) masonry(s*u-.2,s*u+.2,18,41);
  box(brick,0,2.542,.23,5.16,.018,.46);
  for (const u of [-1.79,0,1.79]) {
    const w=u ? .78 : 2, n=u ? 1 : 4, a=w/n;
    box('stone:#e4ceb1',u,1.116,.243,w,.023,.486);
    box(brick,u,2.253,.23,w,.289,.46);
    box('plaster:#f3dcc3',u,2.224,.242,w,.029,.484);
    box(lintel,u,2.254,.463,w,.144,.056);
    box('wood:#594c3e',u,2.254,.492,w,.015,.008);
    box('glass:#c3dfdd',u,1.14,.097,w,1.084,.009);
    for (const y of [1.139,2.159]) box(green,u,y,.102,w,.065,.09);
    for (let i=0;i<n;i++) {
      const x=u-w/2+(i+.5)*a;
      for (const s of [-1,1]) {
        box(green,x+s*(a/2-.024),1.204,.102,.048,.955,.077);
        box('wood:#26372b',x+s*(a/2-.004),1.202,.142,.007,.96,.006);
        box(light,x+s*(a/2-.052),1.204,.124,.009,.955,.017);
      }
      for (const y of [1.32,2.01]) {
        const q=x+(i%2 ? 1 : -1)*(a/2-.017);
        box(lintel,q,y,.143,.024,.077,.012);
        b.disc(brass,mid-q,-.155,y-.003,.006,.006,.083,6);
      }
      box(green,x,1.887,.106,a-.096,.021,.051);
      box(light,x,1.204,.115,a-.096,.012,.046);
      if (i%2===0) {
        box(iron,x+a/2-.026,1.285,.149,.032,.066,.016);
        b.rod(brass,P(x+a/2-.025,1.322,.157),P(x+a/2-.062,1.249,.186),.009);
      }
    }
  }

  // Five shallow jack arches. Alternate triples of stretchers cross the soffits.
  const chalk=['#d9bfa9','#c9aea0','#e2cabb','#ccb49f','#d7bdac'];
  for (let arch=-2;arch<=2;arch++) {
    const u=arch*1.032, A=(s,v,h=0)=>P(u+(s-.5)*.956,2.505-.095*(2*s-1)**2+h,v);
    if (arch<2) box('concrete:#b0a393',u+.516,2.386,2.55,.09,.174,4.18);
    for (let k=0;k<15;k++) {
      const s=k/15,t=(k+1)/15;
      b.quad('#a58c77',A(s,.46,.009),A(t,.46,.009),A(t,4.64,.009),A(s,4.64,.009));
    }
    for (let i=0;i<5;i++) for (let j=0;j<22;j++) for (let k=0;k<3;k++) {
      const cross=(i+j+arch)%2===0, s=(i+(cross?k/3:0))*.2+.005, t=s+(cross?1/15:.2)-.01;
      const v=.465+(j+(cross?0:k/3))*.19, f=v+(cross?.19:.19/3)-.01;
      b.quad('stone:'+chalk[(j*11+k*7+i+arch+2)%5],A(s,v),A(t,v),A(t,f),A(s,f));
    }
  }

  // Bell shades with scalloped lining, braid and separate knotted tassels.
  for (const u of [-1.19,1.19]) {
    const v=1.73, wine='fabric:#70142c', garnet='fabric:#a71938';
    const edge=(t,y,r)=>P(u+r*cos(t),y,v+r*sin(t));
    b.rod('metal:#cbb9a1',P(u,2.244,v),P(u,2.506,v),.006);
    turn(wine,u,v,2,[[.317,.045],[.249,.065],[.178,.096],[.119,.15],[.086,.224],[.086,.258]],32);
    turn(garnet,u,v,2,[[.32,0],[.32,.041],[.317,.045]],32);
    turn('#cb6a62',u,v,2.246,[[.088,0],[.088,.007],[.079,.012]],24);
    turn(brass,u,v,2.256,[[.079,0],[.024,.016],[.012,.03]],12);
    b.disc('glow:#ffc2ac',mid-u,-v,2.014,.313,.313,.006,32);
    for (let i=0;i<24;i++) {
      const t=i*PI/12, m=t+PI/24, f=t+PI/12, x=u+.314*cos(t), z=v+.314*sin(t);
      for (const a of [t,f]) {
        b.quad(wine,edge(a,2.008,.321),edge(m,2.008,.321),edge(m,1.976,.32),edge(a,1.995,.32));
        b.quad('#dc8473',edge(a,2.045,.319),edge(m,2.04,.324),edge(m,2.046,.324),edge(a,2.051,.31));
        b.quad('#dc8473',edge(a,2.237,.088),edge(m,2.245,.09),edge(m,2.249,.09),edge(a,2.241,.088));
      }
      turn(i%3?wine:garnet,x,z,1.894+.007*sin(i*8),[[.026,0],[.009,.05],[.012,.063],[.004,.074],[.004,.11]],6);
      turn('#ba675b',x,z,1.94+.007*sin(i*8),[[.012,0],[.012,.007]],6);
    }
  }

  // Cobalt porcelain lamp on the right-hand ledge; fluted pink silk skirt.
  const lamp=1.936, blue='#213377';
  turn(blue,lamp,.306,1.139,[[.052,0],[.045,.029],[.075,.127],[.071,.175],[.045,.192],[.05,.238],[.024,.255]],16);
  turn(brass,lamp,.306,1.139,[[.055,0],[.055,.011],[.048,.016]],16);
  turn('#4b72b5',lamp,.306,1.312,[[.072,0],[.073,.008],[.05,.019]],16);
  turn(brass,lamp,.306,1.375,[[.026,0],[.023,.085]],10);
  for (let i=0;i<32;i++) {
    const point=(j,t)=>{const a=j*PI/16,r=(t ? .081 : .157)+.008*cos(j*PI/2);
      return P(lamp+r*cos(a),t?1.655:1.425+.012*sin(j*PI/2),.306+r*sin(a));};
    b.quad(i%4<2?'glow:#e11355':'fabric:#ad0843',point(i,0),point(i+1,0),point(i+1,1),point(i,1));
  }
  turn('glow:#ffbfa2',lamp,.306,1.41,[[.013,0],[.041,.018],[.05,.05],[.041,.08],[.012,.099]],10);
  box(iron,1.995,1.081,.479,.04,.05,.033);
  box(iron,1.89,.461,.483,.075,.075,.042);
  const cord=[P(lamp,1.147,.34),P(1.995,1.147,.495),P(2,.8,.512),P(1.89,.5,.505)];
  for (let i=1;i<cord.length;i++) b.rod(iron,cord[i-1],cord[i],.004);

  const leaves=['#315628','#63843c','#356b32','#87a84a','#234823'];
  function leaf(x,y,v,t,r,i) {
    const p=(a,d,h)=>P(x+r*(a*cos(t)-d*sin(t)),y+r*h,v+r*(a*sin(t)+d*cos(t)));
    for (const s of [-1,1]) {
      const k=leaves[(i+(s+1)/2)%5];
      b.quad(k,p(0,0,0),p(.14,.43*s,.25),p(.59,.38*s,.08),p(.51,0,.17));
      b.quad(k,p(.51,0,.17),p(.59,.38*s,.08),p(1,0,-.55),p(.77,0,-.02));
    }
  }
  for (const [u,h] of [[-2.065,.104],[-1.78,.197],[-.68,.22],[-.255,.165],[-.025,.148],[.655,.21],[1.579,.102]]) {
    const v=.32, y=1.14+h, r=h*.54;
    turn('stone:#ab704d',u,v,1.14,[[r*.66,0],[r*.92,h*.8],[r,h*.8],[r,h],[r*.88,h]],10);
    b.disc('#513425',mid-u,-v,y-.017,r*.9,r*.9,.008,10);
    for (let i=0;i<(h>.18?36:8);i++) {
      const a=i*2.4+u, x=u+r*cos(a), z=v+.62*r*sin(a), f=y+h*(.11+.72*(i%7)/6);
      b.rod('#547336',P(u,y-.016,v),P(x,f,z),.004,.002,4);
      leaf(x,f,z,a,h*(.44+.4*(i%3)/2),i);
    }
    if (h>.18) for (const s of [-1,1]) {
      let prev=P(u,y+.02,v);
      const len=u>0?(s>0?14:7):u<-1?4:s<0?8:4;
      for (let j=0;j<len;j++) {
        const x=u+s*(.07+.057*sin(j*.91)+.021*j*(u<0?1:0)), z=.51+.022*sin(j*3), f=y-.065*j;
        const p=P(x,f,z);
        b.rod('#46582a',prev,p,.004,.004,4);
        leaf(x,f,z,j%2 ? .54 : 2.7,.115+.024*cos(j*8),j);
        if (j%3) leaf(x,f-.021,z,1.4+.68*sin(j*6.7),.102,j+1);
        prev=p;
      }
    }
  }

  // Three square-tube frames, with light centre table and warmer side tops.
  for (const [u,w,d,color] of [[-2.11,.84,.73,'#946342'],[-.255,.76,.73,'#c39976'],[1.267,.64,.62,'#ae6539']]) {
    const v=.665+d/2;
    box('wood:#784228',u,.711,v,w,.018,d);
    for (let i=0;i<4;i++) box('wood:'+color,u,.729,v+d*(i-1.5)/4,w,.014,d/4-.002);
    for (const s of [-1,1]) {
      const x=u+s*(w/2-.031);
      box(iron,x,.068,v,.027,.025,d-.046);
      box(iron,x,.674,v,.027,.037,d-.06);
      box(iron,u,.674,v+s*(d/2-.032),w-.062,.037,.026);
      for (const t of [-1,1]) box(iron,x,0,v+t*(d/2-.032),.027,.711,.027);
    }
    const q=u+(u<0 ? .035 : -.09);
    box(u>0?'glass:#d8e0de':iron,q,.743,.73,.067,.059,.038);
    if (u>0) box('metal:#cdbeb3',q,.802,.73,.058,.013,.032);
  }
  // Bentwood spindle backs at the centre, darker straight-backed side chairs.
  function chair(u,v,a,bent) {
    const p=(x,y,z)=>P(u+x*cos(a)-z*sin(a),y,v+x*sin(a)+z*cos(a));
    const rail=(from,to,r,t=r)=>b.rod(bent?'wood:#92522a':iron,from,to,r,t,7);
    const top=bent && a ? .985 : .848;
    b.disc(bent?'wood:#804a2e':'wood:#574437',mid-u,-v,.428,.21,.203,.038,14);
    for (const s of [-1,1]) {
      for (const t of [-1,1]) rail(p(s*.164,0,t*.176),p(s*.131,.437,t*.135),.014,.022);
      rail(p(s*.131,.441,.14),p(s*.157,.692,.154),.021,.017);
      rail(p(s*.157,.692,.154),p(s*.18,top,.192),.017,.014);
      rail(p(s*.15,.202,-.158),p(s*.15,.202,.157),.011);
      if (bent && a) {
        const arm=[p(s*.16,.445,-.138),p(s*.175,.578,-.151),p(s*.181,.626,-.129),
          p(s*.18,.65,-.068),p(s*.165,.652,.162)];
        for (let i=1;i<arm.length;i++) rail(arm[i-1],arm[i],.016);
      }
    }
    const arc=x=>p(x,top+.018*(1-(x/.18)**2),.236-1.35*x*x);
    for (let i=0;i<6;i++) rail(arc(-.18+i*.06),arc(-.12+i*.06),.019);
    if (bent) for (let i=-2;i<=2;i++) rail(p(i*.047,.453,.174-.011*i*i),arc(i*.061),.009,.011);
    else b.quad('wood:#58483e',p(-.157,.595,.16),p(.157,.595,.16),p(.179,top,.194),p(-.179,top,.194));
  }
  chair(-.813,1.036,1.49,true); chair(.305,1.036,-1.55,true); chair(-.26,1.588,0,true);
  chair(-1.48,1.05,-1.47,false); chair(-2.1,1.59,0,false);
  chair(.794,.998,1.56,false); chair(1.785,1,-1.56,false);
}
