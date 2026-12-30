// Entrance: Kasir, Cinema Arg.jpg, 29 June 2017, CC BY-SA 4.0.
// https://commons.wikimedia.org/wiki/File:Cinema_Arg.jpg
// Branch and floor: https://argcenter.com/intro.aspx?q=سینما_ارگ (sinama-4: foyer).
export const section = {
  title: 'Arg Cineplex · Blue-lit entrance', fa: 'ورودی پردیس سینمایی ارگ تجریش',
  photos: ['https://upload.wikimedia.org/wikipedia/commons/0/04/Cinema_Arg.jpg',
    'https://argcenter.com/img/sinama-4.jpg'],
  observed: 'Third-floor entrance in June 2017. Amber outlined سینما ارگ lettering, a film-reel balloon and three unequal stripes at either end of the black fascia. Five roll-ups flank the open glass doors. Four blue step lights lead up past the steel rail to the left arrow for Hall 2.',
  estimated: 'Scaled from the door and banner heights. The landing depth, counter return and continuation of the mall ceiling are approximate. Poster artwork and the neighbouring fruit display are simplified.',
  camera: [1.32, 1.63, 5.38], target: [-0.12, 1.66, 0]
};

export function draw(b, sign) {
  const black='metal:#211e23', trim='metal:#b9bec5', glass='glass:#a7c7d7', bronze='metal:#823924';
  const amber='glow:#ff8918', lamp='glow:#fff7e6', ice='glow:#127aff', ink='#24202b';
  const box=(...a)=>b.box(...a), rod=(...a)=>b.rod(...a);
  const panel=(k,x,y,z,w,h)=>b.quad(k,[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z]);
  const circle=(k,x,y,z,r)=>rod(k,[x,y,z-.012],[x,y,z],r,r,20);

  // Ivory concourse, jointed in both directions. Plaster gives way to timber fins overhead.
  box('stone:#b2a898',0,-.17,3.2,14.4,.166,8);
  for(let i=0;i<18;i++) for(let j=0;j<10;j++)
    b.floor(['stone:#e4dccf','stone:#ded6c9','stone:#e2dacd'][(i*5+j*j)%3],i*.8-6.8,j*.8-.4,.796,.796,0);
  box('plaster:#ede5da',0,3.46,1.3,14.4,.18,11.8);
  for(let i=0;i<22;i++) box('wood:#614533',0,3.325,2.7+i*.2,14.4,.135,.062);
  for(const x of [-5.6,-2.8,0,2.8,5.6]) {
    b.disc(trim,x,1.75,3.44,.102,.102,.02); b.disc(lamp,x,1.75,3.431,.079,.079,.011);
    box(lamp,x,3.307,2.9,1.6,.02,.094);
  }
  box(black,-3.18,0,-.14,2.04,3.46,.36);
  box('stone:#d2ccbf',4.68,0,-.14,5.04,3.46,.36);
  box(black,4.68,2.19,.056,5.04,.97,.07);
  box(black,-1.02,2.38,-.045,6.36,1.08,.32);
  box('metal:#757a7e',4.25,1.05,.076,1.17,.92,.09);
  for(const s of [-1,1]) {
    box(trim,4.25+s*.285,1.075,.125,.554,.87,.022);
    box(black,4.25+s*.047,1.46,.15,.021,.104,.035);
    for(let i=0;i<3;i++) {
      const w=(s<0?1.07:1.38)-i*.235, x=(s<0?-4.16:2.13)-s*w/2;
      box(bronze,x,3.187-.198*i,.13,w+.024,.058,.032);
      box(amber,x,3.197-.198*i,.15,w,.038,.012);
    }
  }
  b.ball('#8b1824',2.93,3.292,.074,.066,.066,.06);

  // Raised channel letters. The profiles are centimetres from the upper left of سینما ارگ.
  // Slice the concave brass faces at changes in height; wrap a luminous tube around the returns.
  function channel(path) {
    const p=(x,y,z=.181)=>[-2.15+.01*x,3.285-.01*y,z];
    const edges=path.map((a,i)=>[a,path[(i+1)%path.length]]);
    for(const [a,c] of edges) {
      b.quad(bronze,p(...a),p(...c),p(...c,.115),p(...a,.115));
      rod(amber,p(...a),p(...c),.011,.011,6);
    }
    const levels=[...new Set(path.map(a=>a[1]))].sort((a,c)=>a-c);
    for(let i=1;i<levels.length;i++) {
      const lo=levels[i-1], hi=levels[i], mid=(lo+hi)/2;
      const cuts=edges.filter(([[,a],[,c]])=>(a<mid)!==(c<mid))
        .map(([[x,y],[u,v]])=>t=>x+(u-x)*(t-y)/(v-y)).sort((a,c)=>a(mid)-c(mid));
      for(let j=0;j<cuts.length;j+=2) {
        const a=cuts[j], c=cuts[j+1];
        b.quad(bronze,p(a(lo),lo),p(a(hi),hi),p(c(hi),hi),p(c(lo),lo));
      }
    }
  }
  channel([[0,34],[54,34],[31,0],[64,0],[64,7],[71,7],[71,16],[59,16],[67,25],[69,30],[69,36],[66,42],[61,46],[55,47],[14,47],[7,45],[3,41]]);
  rod(amber,[-1.79,3.215,.182],[-1.51,3.215,.182],.011);
  channel([[79,18],[93,18],[93,52],[91,57],[87,61],[82,63],[79,63]]);
  channel([[102,1],[116,1],[116,47],[102,47]]);
  channel([[125,1],[140,1],[140,32],[143,32],[144,26],[147,22],[153,18],[159,17],[165,18],[171,22],[174,27],[175,32],
    [178,32],[178,16],[193,16],[193,31],[195,33],[197,31],[197,16],[212,16],[212,31],[271,31],[269,37],[264,42],
    [257,45],[250,46],[209,46],[205,44],[201,46],[191,46],[187,44],[183,46],[161,46],[161,32],[159,30],[157,32],[157,46],[137,46],[131,44],[127,40],[125,35]]);
  for(const [x,y] of [[-.29,3.21],[-.18,2.739],[-.05,2.739]]) {
    circle(amber,x,y,.179,.088); circle(bronze,x,y,.19,.066);
  }
  box('glow:#ffad28',-.65,2.414,.14,2.22,.202,.045);
  sign(-.65,2.515,.169,2.38,.246,'','ARG CINEPLEX','transparent','#632510');
  box(amber,-2.73,2.45,.14,.536,.835,.05);
  circle(bronze,-2.73,3.032,.186,.198);
  for(const [u,v] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]]) circle(lamp,-2.73+u*.112,3.032+v*.112,.198,(u||v) ? .055 : .023);
  for(const s of [-1,1]) rod(bronze,[-2.73+s*.094,2.866,.174],[-2.73+s*.05,2.718,.174],.008);
  box(bronze,-2.73,2.662,.175,.105,.087,.016);
  sign(-2.73,2.548,.177,.52,.112,'','CINEMA','transparent','#672414');

  // Sliding door leaves parked behind the sidelights, sensor hood and access pedestal.
  box(trim,0,2.227,.012,4.35,.153,.188); box(black,0,2.233,.107,4.32,.014,.006);
  b.ball(black,0,2.31,.109,.063,.043,.039);
  for(const s of [-1,1]) for(const z of [-.046,.026]) {
    const x=s*(1.59+z);
    panel(glass,x,1.115,z,1.055,2.23);
    for(const d of [-1,1]) box(trim,x+d*.526,0,z,.027,2.23,.041);
    for(const y of [0,2.18]) box(trim,x,y,z,1.036,.05,.043);
  }
  box('metal:#8d9399',-1.164,0,.129,.174,1.71,.12);
  for(const x of [-1.196,-1.14]) circle('glow:#fb2544',x,1.641,.201,.014);

  // Short flight with individual LED channels below projecting stone nosings.
  box('stone:#585467',0,-.035,-.37,4.32,.039,.74);
  for(let i=0;i<4;i++) {
    const y=.145*(i+1), z=-.74-.324*i;
    box('stone:#25396b',0,0,z-.162,4.32,y-.024,.324);
    box('stone:#4b5984',0,y-.024,z-.155,4.32,.024,.338);
    for(let j=0;j<6;j++) box(ice,(j-2.5)*.705,y-.046,z+.004,.698,.023,.014);
  }
  box('stone:#54505a',0,0,-3.318,6.4,.58,2.564);
  for(const s of [-1,1]) {
    box('plaster:#6b6469',s*2.235,0,-1.18,.15,3.46,1.8);
    box('plaster:#6b6469',s*2.755,.58,-2,.89,2.88,.085);
  }
  for(let i=0;i<4;i++) {
    const z=-.8-i*.324, y=.145*(i+1);
    rod(trim,[-1.12,y,z],[-1.12,y+.91,z],.017); b.disc(trim,-1.12,z,y,.046,.023,.026,10);
    const h=.29+i*.205, r=i===3 ? .027 : .011;
    rod(trim,[-1.12,h,-.5],[-1.12,h+.58,-1.796],r);
  }
  rod(trim,[-1.12,1.485,-1.796],[-1.12,1.485,-2.1],.027);
  rod(trim,[-2.16,1.485,-2.1],[-1.12,1.485,-2.1],.027);
  for(let i=0;i<5;i++) rod(trim,[-1.12-i*.25,.58,-2.1],[-1.12-i*.25,1.485,-2.1],.018);
  box('plaster:#625963',0,.58,-4.54,6.4,2.88,.12);
  for(const s of [-1,1]) box('plaster:#574f59',s*3.13,.58,-3.26,.14,2.88,2.44);
  box('plaster:#776971',-1.82,.58,-3.8,1.64,2.88,1.37);
  box(ink,-1.49,1.974,-3.089,.595,.32,.052);
  sign(-1.49,2.205,-3.052,.56,.14,'به طرف سالن ۲','','transparent','#fff8ef');
  panel(lamp,-1.47,2.074,-3.053,.29,.037);
  b.quad(lamp,[-1.69,2.074,-3.052],[-1.57,2,-3.052],[-1.57,2.148,-3.052],[-1.69,2.074,-3.052]);
  box('wood:#492f30',1.47,.58,-3.66,2.95,1.07,.72); box(black,1.47,1.65,-3.66,3.11,.062,.8);
  box(black,1.47,2.26,-4.35,2.82,.5,.16);
  for(let i=0;i<7;i++) for(let j=0;j<3;j++) panel(j?'#7195a4':'#c3d6d7',.3+i*.386,2.64-j*.11,-4.264,.205+(i*j%3)*.035,.035);
  for(const z of [-1.44,-2.84,-3.9]) for(const x of [-1.25,1.25]) box(lamp,x,3.43,z,.54,.03,.072);

  // Stylised printed ensembles on five separate sprung stands and a sixth, wall-lit panel.
  function poster(i,x,z,paper) {
    const wall=i===0, w=wall ? .94 : .806;
    if(!wall) {
      box(i<4?black:trim,x,.018,z-.028,w+.018,.062,.098);
      for(const s of [-1,1]) box(black,x+s*.255,.004,z-.046,.036,.014,.285);
      box(trim,x,1.994,z-.008,w,.019,.019);
    } else box(black,x,.61,z-.032,1.018,1.44,.062);
    box(paper,x,wall ? .65 : .08,z-.008,w,wall?1.35:1.914,.016);
    const print=(c,u,y,a,h,d=.004)=>panel(c,x+u,y,z+d,a,h);
    const oval=(c,u,y,a,h,d)=>b.ball(c,x+u,y,z+d,a,h,.0017,8);
    function bust(u,y,r,base,c,skin,d=.009) {
      b.quad(c,[x+u-1.56*r,base,z+d],[x+u+1.56*r,base,z+d],[x+u+.95*r,y-r,z+d],[x+u-.95*r,y-r,z+d]);
      oval(c,u,y,r,1.44*r,d+.003); oval(skin,u+r*.14,y-.12*r,.75*r,r,d+.008);
      for(const eye of [-.09,.61]) print(c,u+r*eye,y+.07*r,r*.31,.1*r,d+.011);
      print(c,u+r*.29,y-.65*r,.42*r,.066*r,d+.011);
    }
    if(i===3) {
      print('#c18594',0,.683,.805,1.205); bust(-.013,1.011,.194,.13,'#604252','#cc8b7b');
      oval('#dfc7ae',.01,.31,.236,.135,.023); oval('#f3e0c3',.119,.411,.13,.117,.028);
      oval('#bc9777',.035,.388,.045,.099,.034); oval(ink,.139,.429,.016,.018,.036); oval(ink,.23,.391,.023,.013,.036);
      sign(x,1.687,z+.021,.773,.456,'رگ خواب','S U B D U E D','transparent','#ae2345');
    } else if(i===4) {
      print('#907c63',0,1.24,.245,.759);
      b.quad('#7a6556',[x-.119,1.617,z+.006],[x+.119,1.617,z+.006],[x,1.875,z+.006],[x,1.875,z+.006]);
      print(ink,0,.375,.806,.59); bust(-.223,1.031,.083,.565,'#705540','#a48374');
      bust(.222,1.022,.088,.572,'#51453e','#c69b81'); bust(0,1.175,.105,.57,ink,'#b88c78',.023);
      print('#edc586',0,.931,.071,.011,.029); print('#edc586',0,.923,.011,.11,.029);
      sign(x,.552,z+.04,.642,.266,'اکسیدان','OXIDAN','transparent','#dfaf4d');
    } else if(i===5) {
      bust(.073,1.421,.19,.567,'#466067','#d2bbaa'); bust(-.185,.84,.081,.558,'#172a32','#a48973',.025);
      for(const u of [0,.054]) b.quad('#728983',[x-.172+u,1.47,z+.021],[x-.14+u,1.47,z+.021],[x+.32+u,.57,z+.021],[x+.288+u,.57,z+.021]);
      print(ink,0,1.903,.568,.035); print(ink,0,1.853,.614,.018);
    } else {
      for(let n=0;n<4;n++) bust((n-1.5)*.185,1.246+(i===1?n%2*.18:0),.079,i===0?1.14:.742,
        i===0?['#385d51','#a43643','#283e60','#735376'][n]:i===1?'#ada09d':['#543748','#274555','#302631',ink][n],'#d2a58d',.01+n*.009);
      print(i===2?'#3f7772':'#a64255',0,i===2 ? .479 : 1.77,.573,i===2 ? .104 : .026);
      if(i===2) sign(x,1.796,z+.01,.779,.203,'مادر قلب اتمی','','transparent','#ffebe1');
      if(!i) for(let n=0;n<5;n++) print(n%2?ink:'#675261',n*.148-.3,.885+(n%2)*.061,.115,.163);
    }
    if(i!==3) for(let j=0;j<5;j++) print(i===2||i===4?'#b4a693':'#776967',0,(wall?1.667:.314)-j*.023,.63-.061*(j%3),.007,.014);
  }
  poster(0,-3.169,.107,'glow:#c9d8e6'); poster(1,-2.355,.285,'#e1d7ce'); poster(2,-1.53,.357,'#302c3f');
  poster(3,1.445,.379,'#f1e4dc'); poster(4,2.273,.334,'#bacbc2'); poster(5,3.101,.291,'#d7e0da');

  // Edge of the neighbouring counter, fruit under glass and a suspended cluster of pink balloons.
  box('wood:#39272b',-5.7,0,-.112,3,3.46,.24);
  box('plaster:#f4e4db',-5.7,2.58,.718,3,.88,1.49);
  const loop=[[.06,3.165],[.06,2.824],[.101,2.78],[.52,2.78],[1,3.087],[.93,3.158],[.824,3.19],[.71,3.163],
    [.613,3.082],[.543,2.946],[.55,2.82],[.617,2.722],[.735,2.681],[.86,2.689],[.959,2.768]].map(([z,y])=>[-4.159,y,z]);
  for(let i=1;i<loop.length;i++) rod('glow:#def4ff',loop[i-1],loop[i],.039);
  rod(lamp,[-4.2,3.314,.062],[-4.12,3.314,.062],.054);
  for(const x of [-5.96,-5.27]) for(const y of [1.435,2.104]) {
    panel('glow:#e6d1bc',x,y,.019,.653,.64); circle(y>2?'#b84758':'#df9238',x,y,.038,.194);
  }
  box(black,-4.873,0,.537,1.235,.741,.85); box(glass,-4.873,.741,.537,1.232,.417,.842);
  for(let i=0;i<6;i++) for(let j=0;j<3;j++)
    b.ball(i<3?'#e26c34':'#e6bb40',-5.32+.177*i,.819,.31+j*.197,.081,.078,.084,6);
  box(lamp,-4.873,1.133,.838,1.151,.019,.031); box('stone:#eee0c8',-6.318,0,1.117,1.764,1.016,.826);
  for(const [u,v] of [[-.09,.147],[.116,.141],[-.155,-.028],[.147,-.103],[-.044,-.131]])
    b.ball('#dc7ea2',-4.852+u,2.017+v,.802-v*.49,.167,.168,.172,9);
  rod(trim,[-4.852,2.58,.802],[-4.852,2.018,.802],.006);
}
