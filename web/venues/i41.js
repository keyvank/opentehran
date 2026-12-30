// The OSM pin (4361403308, previously Iranian Artists' Forum Café Restaurant)
// is on the west wing. Hamgardi's Khaneh address specifies پشت بام غربی:
// https://hamgardi.com/fa/Restaurant/17172-کافه-و-رستوران-خانه
const booths = [-1.52, -4.29, -7.06];
const pairs = [[-.93,-1.48],[-.93,-4.18],[-.93,-7.57],[1.22,-1.52],[1.22,-4.32],
  [1.22,-7.56],[3.32,-1.55],[3.32,-4.18],[3.26,-8.52]];
const posts = [-.09,-2.86,-5.63,-8.4,-11.17];
export const venue = {
  name: 'Baam Khaneh Cafe Restaurant', fa: 'کافه رستوران بام خانه',
  photos: [
    // poi_photo-824687: whole hall. Compare the circular خانه on its glass door
    // with 1031901 (brand only; the street-level green canopy is a different room).
    'https://balad.ir/p/2dZFSKpTagUnfX/gallery?page=3',
  ],
  observed: 'Iranian Artists’ Forum, Iranshahr. Khaneh roundel on the right-hand glass doors, twin pitched glazed pavilion with white frames, brass drum pendants, four moulded panels behind a fluted bench, bar on the right, dark channel-back chairs and a tree between the bays.',
  estimated: 'West roof attribution from the Khaneh address, map history, logo and freestanding roof form; the mixed Forum gallery does not label floors. One night view, c. 2022. Colours corrected for amber light, spacing, rear service details and near end inferred. Level entry in place of access through the Forum.',
  width: 9.4, depth: 11.4, entry: -2.35,
  eye: [-2.30,-2.16,-.05], aim: [.32,-7.31],
  solids: [[0,-11.32,4.7,.08],[-4.62,-5.7,.08,5.7],[4.62,-5.7,.08,5.7],
    [-3.93,-.08,.77,.08],[1.58,-.08,3.12,.08],[-2.25,-10.51,2.29,.73],
    [2.41,-10.43,2.11,.81],[4.17,-6.29,.38,1.04],[4.26,-4.99,.23,.23],[4.26,-7.59,.23,.23],
    [-.37,-5.63,.32,.32], ...posts.map(z => [0,z,.075,.075]),
    ...booths.map(z => [-3.94,z,.59,1.03]), ...pairs.map(([x,z]) => [x,z,.52,.97])],
};

export function draw(b, sign) {
  const box = (...args) => b.box(...args), rod = (...args) => b.rod(...args);
  const frame = 'metal:#f4dfb5', linen = 'fabric:#ead6b0', glass = 'glass:#756858';
  const brass = 'metal:#b48349', rim = 'metal:#714727', bulb = 'glow:#ffcc77';
  const walnut = 'wood:#482a1d', ebony = 'wood:#291b16', leather = 'fabric:#b08e70';
  const velvet = 'fabric:#4d503b', cream = 'plaster:#e7d4b8', black = 'metal:#382b24';
  box('concrete:#806044',0,-.2,-5.7,9.4,.194,11.4);
  const planks = ['wood:#916446','wood:#98684a','wood:#926345','wood:#996c4e','wood:#886046'];
  for (let i=0; i<57; i++) for (let j=0; j<=4; j++) {
    const start=-4.7+2.35*j-(i*7%11)*.19, l=Math.max(-4.7,start), r=Math.min(4.7,start+2.35);
    if (r-l>.01) b.floor(planks[(2*i+3*j)%5],(l+r)/2,-.1-i*.2,r-l-.002,.198,0);
  }

  // Two parallel ridges sharing a gutter and a row of square steel posts.
  function slope(k,x,y,u,v,z,d,h) {
    const p = [[x,y,z],[u,v,z],[u,v,z-d],[x,y,z-d]], q = p.map(([a,c,e]) => [a,c+h,e]);
    b.quad(k,...p); b.quad(k,...q);
    for (let i=0; i<4; i++) b.quad(k,p[i],p[(i+1)%4],q[(i+1)%4],q[i]);
  }
  for (const z of posts) {
    for (const x of [-4.62,0,4.62]) {
      box(frame,x,0,z,.115,2.76,.115);
      box(frame,x,2.51,z,.142,.19,.142);
      box(rim,x,.005,z,.145,.045,.145);
    }
    box(frame,0,2.61,z,9.32,.115,.104);
  }
  for (const s of [-1,1]) {
    const x = 2.35*s, edge = 4.62*s;
    for (const a of [-1,1]) {
      slope(linen,x,3.42,x+2.35*a,2.73,0,11.4,.06);
      for (const z of posts) slope(frame,x,3.31,x+2.32*a,2.63,z+.056,.112,.115);
    }
    box(frame,x,3.28,-5.7,.095,.15,11.4);
    for (const z of [-11.31,-.055])
      b.quad(linen,[x-2.35,2.69,z],[x+2.35,2.69,z],[x,3.44,z],[x,3.44,z]);
    box(frame,edge,2.618,-5.7,.14,.128,11.39);
    for (const [a,c] of s<0 ? [[.09,11.24]] : [[.09,5.28],[7.3,11.24]]) {
      const z=-(a+c)/2, d=c-a;
      box(cream,edge,0,z,.13,.48,d);
      box(frame,edge,.48,z,.156,.06,d);
      b.quad(glass,[edge,.54,-a],[edge,.54,-c],[edge,2.62,-c],[edge,2.62,-a]);
      box(frame,edge,2.04,z,.09,.082,d);
      for (let p=a+1.385; p<c-.15; p+=1.385) box(frame,edge,.54,-p,.045,2.1,.035);
    }
    // The near end is out of shot; continue the light frame around a clear opening.
    for (const [a,c] of s<0 ? [[-4.62,-3.22],[-1.48,0]] : [[0,4.62]]) {
      b.quad(glass,[a,0,-.09],[c,0,-.09],[c,2.62,-.09],[a,2.62,-.09]);
      box(frame,(a+c)/2,0,-.09,c-a,.095,.095);
      for (let p=a; p<c; p+=1.54) box(frame,p,0,-.09,.064,2.65,.082);
    }
    // Broad rolled brass shades with recessed diffusers and stepped lower lips.
    for (const z of [-1.47,-4.55,-7.16,-9.78]) {
      b.disc(rim,x,z,3.23,.078,.078,.06,10);
      b.disc(brass,x,z,2.47,.014,.014,.78,6);
      b.lathe(brass,x,z,2.285,[[.307,.018],[.316,0],[.339,0],[.339,.185],[.334,.195],[0,.195]],24);
      b.disc(bulb,x,z,2.304,.316,.316,.041,20);
      b.lathe(rim,x,z,2.294,[[.239,.017],[.243,.002],[.251,.002],[.253,.017]],20);
      b.disc(rim,x,z,2.48,.038,.038,.081,8);
    }
  }
  box(frame,0,2.61,-5.7,.131,.15,11.4);
  box(frame,-3.22,0,-.09,.09,2.59,.102);
  box(frame,-2.35,2.25,-.09,1.74,.36,.076);

  // Side threshold on a raised timber landing, a panel each side of the meeting stiles.
  for (let i=0; i<3; i++) {
    box(walnut,4.18+.075*i,.14*i,-6.29,.74-.15*i,.14,2.01);
    box('wood:#895a39',3.81+.15*i,.14*i+.117,-6.29,.045,.026,2.02);
  }
  for (const z of [-5.28,-6.29,-7.3]) box(black,4.61,.42,z,.075,2.23,.041);
  for (const z of [-5.785,-6.795]) {
    b.quad(glass,[4.61,.42,z-.5],[4.61,.42,z+.5],[4.61,2.62,z+.5],[4.61,2.62,z-.5]);
    box(black,4.61,.42,z,.073,.065,1.01);
    const v=z+Math.sign(-6.29-z)*.399;
    rod(brass,[4.48,1.29,v],[4.48,1.7,v],.015);
    for (const y of [1.33,1.66]) rod(brass,[4.48,y,v],[4.6,y,v],.014);
  }
  rod('#fff0d4',[4.59,1.92,-5.86],[4.604,1.92,-5.86],.174,.174,30);
  rod('#332321',[4.585,1.92,-5.86],[4.59,1.92,-5.86],.133,.133,30);
  sign(4.58,1.92,-5.86,.236,.153,'خانه','','transparent','#fff1d2',-Math.PI/2);
  sign(4.58,1.776,-5.86,.132,.029,'','Home Cafe','transparent','#30271d',-Math.PI/2);

  // Left wall: a run of four mouldings above the bench. One small abstract print.
  box('plaster:#b99779',-2.35,0,-11.32,4.7,2.74,.16);
  box('brick:#f2dec0',2.35,0,-11.32,4.7,2.74,.16);
  for (let i=0; i<4; i++) {
    const x=-4.015+i*1.12, mould='plaster:#d1b291';
    for (const u of [-.396,.396]) box(mould,x+u,1.17,-11.215,.034,1.368,.045);
    for (const y of [1.17,2.505]) box(mould,x,y,-11.215,.768,.033,.045);
    if (i===1 || i===2) {
      rod(rim,[x,1.99,-11.24],[x,1.99,-11.15],.065);
      rod(brass,[x,1.91,-11.158],[x,2.136,-11.04],.012);
      b.lathe(brass,x,-11.04,2.09,[[.018,0],[.047,.031],[.044,.06]],10);
      b.ball(i===1 ? bulb : 'metal:#e4c09c',x,2.2,-11.04,.081,.082,.081,10);
    }
  }
  box('fabric:#f5dec0',-.65,1.63,-11.211,.55,.49,.038);
  for (let i=0; i<13; i++) {
    const x=-.66+.16*Math.cos(i*1.93), y=1.86+.125*Math.sin(i*3.8);
    rod(i<9?'#885848':'#ba5338',[x,y,-11.187],[x+.084,y+.08*Math.cos(i),-11.187],i<9?.005:.029,.009,4);
  }
  box('#e6d7bd',-4.18,0,-10.96,.695,1.81,.49);
  box('#756048',-4.18,1.48,-10.707,.31,.05,.023);
  for(let i=0;i<5;i++) box('#ac9880',-4.18,1.63+i*.024,-10.707,.57,.012,.022);

  // Upholstered channels have a sloping spine and faceted, individually rolled faces.
  function seat(x,z,f,w,n,fabric,bench=false) {
    const sofa=w>1, h=sofa?1.06:1.021, back=z-.212*f;
    if (sofa) box(walnut,x,.072,z,w-.051,.246,.48);
    if (!bench) for (const a of [-1,1]) for (const t of [-1,1])
      rod(ebony,[x+a*(w/2-.046),0,z+t*.216],[x+a*(w/2-.061),.375,z+t*.18],.019,.03,4);
    box(fabric,x,sofa?.17:.335,z,w,sofa?.21:.069,.545);
    box(fabric,x,.381,z+.048*f,w+.008,.079,.454);
    const p=(u,y,v)=>[x+u,y,back+f*(v-(y-.37)*.12+.043*(u/w)**2)];
    for (let i=0; i<n; i++) {
      const a=w*(i/n-.5), c=a+w/n, l=Math.min(.022,w/n*.24);
      const line=[[a,.017],[a+l,.041],[c-l,.041],[c,.017],[c,-.06],[a,-.06]];
      for (let j=0;j<line.length;j++) {
        if ((j===3 && i<n-1) || (j===5 && i)) continue;
        const [u,v]=line[j], [r,t]=line[(j+1)%6];
        b.quad(fabric,p(u,.37,v),p(r,.37,t),p(r,h-.026,t),p(u,h-.026,v));
        b.quad(fabric,p(u,h-.026,v),p(r,h-.026,t),p(r,h,t*.7),p(u,h,v*.7));
      }
      b.quad(fabric,p(a,h,-.042),p(c,h,-.042),p(c,h,.0119),p(a,h,.0119));
      b.quad(fabric,p(a,h,.0119),p(c,h,.0119),p(c-l,h,.0287),p(a+l,h,.0287));
    }
  }
  function table(x,z,w,napkin=true) {
    box(ebony,x,0,z,.49,.048,.43);
    box(walnut,x,.048,z,.218,.622,.19);
    box(ebony,x,.67,z,w,.077,.751);
    box('metal:#604333',x,.747,z,w+.005,.012,.758);
    b.floor(glass,x,z,w,.752,.761);
    if (!napkin) return;
    const a=x+w*.32;
    box('metal:#56392a',a,.76,z,.144,.067,.067);
    for (const f of [-1,1]) b.quad('#fff0d2',[a-.062,.821,z],[a+.062,.821,z],[a+.063,.879,z-.023*f],[a-.063,.85,z+.011*f]);
  }
  seat(-1.92,-10.89,1,3.79,36,leather,true);
  for (const x of [-3.28,-2.02,-.76]) table(x,-10.1,.986);
  for (const z of booths) {
    table(-3.94,z,1.132);
    for (const f of [-1,1]) seat(-3.94,z-f*.663,f,1.157,9,leather);
  }
  for (const [x,z] of pairs) {
    table(x,z,1.016,z!==-4.18);
    for (const f of [-1,1]) seat(x,z-f*.624,f,.523,5,velvet);
  }
  for (const x of [-1.165,-.702]) {
    b.lathe('#f9e3be',x,-4.18,.762,[[0,0],[.106,0],[.174,.022],[.178,.028],[.14,.026],[0,.009]],16);
    b.lathe(x<-1?rim:'#e6c399',x,-4.18,.778,[[.066,0],[.108,.061],[.105,.073],[.097,.073],[.086,.024],[0,.015]],14);
    rod(brass,[x-.162,.87,-4.23],[x+.03,.808,-4.17],.009,.006,5);
    box('#ebd6bc',x,.762,-3.945,.214,.009,.094);
    rod('metal:#b4a58c',[x-.092,.777,-3.956],[x+.064,.778,-3.956],.006,.004,5);
    for (const dz of [-.008,0,.008]) rod('metal:#b4a58c',[x+.06,.778,-3.956],[x+.105,.784,-3.956+dz],.003,.002,4);
  }

  // Service end behind the central posts.
  box(walnut,2.42,0,-9.99,3.98,1.012,.602);
  box('stone:#b48961',2.42,1.012,-9.99,4.098,.07,.696);
  box(rim,2.42,.101,-9.685,3.92,.025,.02);
  for (let i=0;i<10;i++) box('wood:#6b4732',.651+i*.393,.14,-9.681,.364,.79,.024);
  box(black,3.29,1.083,-10.07,1.01,.422,.462);
  box('#33221e',3.29,1.17,-9.834,.87,.222,.026);
  for (let i=0;i<5;i++) b.disc(cream,2.926+i*.173,-10.07,1.505,.05,.05,.081,8);
  box(ebony,.966,1.082,-9.99,.13,.18,.1);
  box(black,.966,1.213,-9.99,.48,.299,.052);

  function pot(x,z,r) {
    b.lathe('stone:#aa8962',x,z,0,[[.69*r,0],[r,.404],[r,.462],[.89*r,.462],[.89*r,.407]],14);
    b.disc('#392414',x,z,.401,.9*r,.9*r,.023,12);
  }
  for (const z of [-4.99,-7.59]) {
    pot(4.26,z,.202);
    for (let i=0;i<28;i++) {
      const a=i*2.4, h=.86+(i%7)*.069, l=.34-(i%7)*.032;
      const p=(r,y,w=0)=>[4.26+r*Math.cos(a)-w*Math.sin(a),y,z+r*Math.sin(a)+w*Math.cos(a)];
      const k=['#476035','#727338','#444c23'][i%3];
      b.quad(k,p(0,.42),p(.46*l,h-.049,.032),p(.67*l,h),p(.46*l,h-.049,-.032));
      b.quad(k,p(.46*l,h-.049,-.032),p(.67*l,h),p(l,h-.21),p(.86*l,h-.048,-.021));
      b.quad(k,p(.46*l,h-.049,.032),p(.67*l,h),p(l,h-.21),p(.86*l,h-.048,.021));
    }
  }
  pot(-.39,-5.63,.273);
  const fork = [-.36,1.21,-5.65], bark = 'wood:#795037';
  rod(bark,[-.39,.42,-5.63],[-.49,.89,-5.64],.082,.063);
  rod(bark,[-.49,.89,-5.64],fork,.065,.044);
  for(let i=0; i<7; i++) {
    const u=i*2.4, mid=[-.47+.16*Math.cos(u),1.43+.097*i,-5.62+.23*Math.sin(u)];
    rod(bark,fork,mid,.023,.014,5);
    for (let t=0;t<5;t++) {
      const x=mid[0]+.29*Math.cos(u+t*1.52), z=mid[2]+.32*Math.sin(u+t*1.52), y=mid[1]+.17*t-.04;
      rod(bark,mid,[x,y,z],.009,.003,4);
      for (let j=0; j<31; j++) {
        const a=j*2.4+i+t, d=.051+.164*Math.sin(j*4.8), l=.052*Math.cos(a), v=.053*Math.sin(a);
        const X=x+d*Math.cos(a), Y=y+.197*Math.sin(16*a)+.07, Z=z+d*Math.sin(a);
        if (j%10===0) rod(bark,[x,y,z],[X,Y,Z],.004,.0015,3);
        b.quad(['#475327','#767236','#344725','#8e823b'][(i+j)%4],
          [X,Y,Z],[X+l-v*.35,Y+.016,Z+v+l*.35],[X+1.91*l,Y-.05,Z+1.91*v],[X+l+v*.35,Y,Z+v-l*.35]);
      }
    }
  }
}
