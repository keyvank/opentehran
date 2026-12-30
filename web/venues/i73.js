// CafeYab: no65yard-2 (overlook into the yard), no65yard-3 (coffee bar).
// Also 160875219-… (slatted table), no65yard-1 and no65yar-4 (cups, plates and chair).
export const venue = {
  name: 'No. 65 Yard Cafe', fa: 'کافه حیاط شماره ۶۵',
  photos: ['https://www.cafeyab.com/guide/no65-yard'],
  observed: 'CafeYab lists حیاط شماره ۶۵ at 32 Mousavi opposite Mohammad Agha, Ferdowsi, Tehran, about 30 m from the pin. Small grid paving, plank banquette with five coloured pads and mismatched cushions, four square tables, joined communal tables, crossed chair backs, bud vases and overhanging branches. The white bar has four different wire pendants, a tall black drip tower and returning shelves of packets and jars.',
  estimated: 'Historical listing (1398); current occupancy unknown. Sized from chairs and the service opening. The street end, small name label, connection from yard to bar, tree roots and hidden parts of the counter and rear alcoves are inferred. Place settings and textile motifs simplified.',
  width: 6, depth: 13.4, entry: 0, eye: [0,-.55,-.16], aim: [-.14,-6],
  solids: [
    [-2.92,-6.7,.08,6.7],[2.92,-6.7,.08,6.7],[0,-13.32,3,.08],
    [-2.02,-.1,.82,.075],[2.02,-.1,.82,.075],
    [-1.87,-4,.7,3.2],[-.9,-3.46,.27,2.63],[-1.6,-7.47,.25,.27],
    [2.51,-5.82,.33,2.64],[1.14,-7.82,1.02,.64],[1.91,-6.06,.43,.43],
    [1.35,-2.62,.43,.66],[2.32,-1.32,.46,.99],[1.71,-8.53,1.13,.07],
    [-.94,-11.88,1.94,1.38],[.71,-10.38,.2,.13],[2.71,-11.02,.13,.2],[1.9,-12.88,.94,.4],
  ],
};

const sides = [-1,1], ink = 'metal:#222426', oak = 'wood:#d7a46d', wall = 'plaster:#fff7eb';
const red = 'fabric:#c43344', blue = 'fabric:#26a5bc', gold = 'fabric:#ecb548', milk = 'fabric:#faeee1';
const sage = 'metal:#558276', aqua = 'metal:#53b6bc', glass = 'glass:#c5e1dc';
const timber = ['wood:#a36640','wood:#bd8454','wood:#915732','wood:#d49b5c','wood:#70482f'];
const { sin, cos, PI } = Math;

export function draw(b, sign) {
  const box = (...p) => b.box(...p);
  box('concrete:#d4d0c9',0,-.14,-4.25,6,.14,8.5);
  box('wood:#b18561',0,-.14,-10.95,6,.14,4.9);
  for (let i=1;i<85;i++) {
    const w=i%3?.004:.01;
    b.floor('#928e89',0,-i/10,5.68,w,.002);
    if (i<57) b.floor('#928e89',i/10-2.85,-4.25,w,8.5,.003);
  }
  for (const s of sides) {
    box(wall,2.92*s,0,-6.7,.16,3.09,13.4);
    box(wall,2.02*s,0,-.1,1.64,2.59,.15);
  }
  sign(2,1.58,-.012,1.15,.22,'حیاط شماره ۶۵','','transparent','#403936',0);
  box(wall,0,0,-13.32,5.68,2.91,.16);
  box(wall,0,2.91,-10.95,5.68,.18,4.9);
  box(wall,1.71,0,-8.53,2.26,2.91,.14);

  // The long edge at the top of the overhead photo runs down the right wall here.
  box('wood:#483427',2.505,0,-5.82,.65,.396,5.28);
  for (let i=0;i<55;i++) box(timber[(i*3+i%4)%5],2.505,.016,-8.412+.096*i,.66,.392,.092);
  box(timber[2],.54,0,-8.24,.82,.4,.44);
  box('fabric:#315077',.54,.4,-8.24,.8,.059,.43);
  box('#eee9df',2.829,1.04,-5.7,.018,.082,.084);
  for (const s of sides) box('#514740',2.816,1.076,-5.7+s*.012,.009,.009,.009);
  box('#f3eee7',2.816,1.4,-5.69,.048,.045,.663);
  [red,blue,gold,blue,red].forEach((key,i)=>{
    box(key,2.50,.408,-8.02+.69*i,.64,.065,.683);
    box(key,2.50,.473,-8.02+.69*i,.62,.011,.665);
  });
  // Loose tilted cushions, welted edges, individually pieced faces.
  function pillow(z,x,y,w,h,tilt,key,motif,thread) {
    const p=(u,v,d=0)=>[x+.19*h*v+d,y+h*v*cos(tilt)-w*u*sin(tilt),z+w*u*cos(tilt)+h*v*sin(tilt)];
    const stitch=(a,c,e,f)=>b.quad(thread,...[a,c,e,f].map(([u,v])=>p(u,v,-.003)));
    const rim=[[-.46,-.46],[0,-.46],[.46,-.46],[.46,0],[.46,.46],[0,.46],[-.46,.46],[-.46,0]];
    for (let i=0;i<8;i++) {
      const [u,v]=rim[i], [a,c]=rim[(i+1)%8];
      const edge=(u,v,d)=>p(1.11*u,1.11*v,d);
      b.quad(key,p(u,v),p(a,c),edge(a,c,.066),edge(u,v,.066));
      b.quad(key,edge(u,v,.066),edge(a,c,.066),p(a,c,.136),p(u,v,.136));
    }
    for(const d of [0,.136]) b.quad(key,p(-.46,-.46,d),p(.46,-.46,d),p(.46,.46,d),p(-.46,.46,d));
    if (motif===0) for(let j=0;j<4;j++) {
      const u=j*.225-.34;
      stitch([u-.11,0],[u,.46],[u+.11,0],[u,-.46]);
    }
    if (motif===1) for(let i=0;i<4;i++) for(let j=0;j<6;j++) {
      const u=-.45+.225*i,v=-.43+.139*j+.12*(i%2),a=u+.225,c=v+(i%2?-.12:.12);
      stitch([u,v],[a,c],[a,c+.062],[u,v+.062]);
    }
    if (motif===2) for(let i=0;i<6;i++) for(let j=0;j<6;j++) if ((i+j)%2) {
      const u=-.45+i*.15,v=j*.15-.45;
      stitch([u,v],[u+.15,v],[u+.15,v+.15],[u,v+.15]);
    }
    if (motif===3) for(let i=0;i<8;i++){
      const petal=(a,r)=>[r*cos(a*PI/4),r*sin(a*PI/4)];
      stitch(petal(i,.06),petal(i-.45,.22),petal(i,.41),petal(i+.45,.22));
    }
  }
  const navy='fabric:#27323f';
  [navy,milk,navy,'fabric:#eabdb1',milk,'fabric:#b69778',milk,navy].forEach((k,i)=>
    pillow(-8.1+.454*i,2.638,.69,.455-i%2*.046,.46,(i%3-1)*.14,k,[1,3,2,2,3,3,3,1][i],[milk,red,milk,milk,blue,red,sage,milk][i]));
  pillow(-8.16,2.34,.64,.44,.28,.05,navy,0,milk);
  pillow(-6.75,2.385,.663,.39,.39,.16,milk,1,gold);
  pillow(-4.84,2.41,.626,.36,.33,-.19,milk,3,gold);

  // Splayed feet, two thin cross braces and a bowed sheet-metal top rail.
  function chair(x,z,dx,dz,key,pad) {
    const p=(u,y,v)=>[x+dx*v-dz*u,y,z+dz*v+dx*u];
    const rail=(a,c,r)=>b.rod(key,p(...a),p(...c),r,r,4);
    for (const s of sides) {
      rail([s*.208,0,.222],[s*.188,.415,.187],.023);
      rail([s*.217,0,-.24],[s*.189,.415,-.183],.023);
      rail([s*.189,.41,-.183],[s*.208,.862,-.234],.021);
      rail([s*.188,.501,-.198],[-s*.205,.782,-.222],.013);
    }
    for(let i=-2;i<2;i++){
      const arc=(a,y,d=0)=>p(a*.106,y-.004*a*a,-.277+.011*a*a+d);
      b.quad(key,arc(i,.786),arc(i+1,.786),arc(i+1,.884),arc(i,.884));
      b.quad(key,arc(i,.884),arc(i+1,.884),arc(i+1,.884,.018),arc(i,.884,.018));
    }
    box(key,x,.393,z,.435,.035,.43);
    box(pad,x,.428,z,.41,.048,.407);
  }
  function table(x,z,w,d) {
    const slats=d>1?['wood:#995e40','wood:#a56846','wood:#8c5439']:timber;
    for (const a of sides) for(const c of sides) box(ink,Math.min(2.15,x+a*(w/2-.035)),0,z+c*(d/2-.035),.036,.716,.036);
    box('wood:#5a3624',x,.715,z,w,.042,d);
    const n=Math.round((d-.18)/.12), pitch=(d-.18)/n;
    for (const s of sides) {
      b.floor(slats[0],x+s*(w/2-.044),z,.086,d,.76);
      b.floor(slats[1],x,z+s*(d/2-.044),w-.18,.086,.76);
    }
    for (let i=0;i<n;i++) b.floor(slats[i%3],x,z+pitch*(i-(n-1)/2),w-.18,pitch-.003,.76);
  }
  let end=-.8;
  for(const d of [1.65,1.18,1.82,1.75]) { table(-1.6,end-d/2,.85,d-.009); end-=d; }
  for(let i=0;i<10;i++) {
    chair(-2.28,-1.08-i*.63,1,0,sage,i===7?milk:'fabric:#476c64');
    if(i<9) chair(-.918,-1.09-i*.593,-1,0,ink,'fabric:#39443c');
  }
  chair(-1.6,-7.46,0,1,sage,red);
  chair(1.22,-7.53,1,0,aqua,red);
  chair(1.91,-8.184,0,1,aqua,'fabric:#345475');
  chair(1.36,-2.225,0,-1,aqua,milk);
  for (const [x,z] of [[1.91,-6.06],[1.91,-7.57],[.54,-7.6],[1.35,-2.85]]) table(x,z,.83,.83);
  settings(b);
  canopy(b);
  coffeeBar(b);
}

function settings(b) {
  const china='#fff4db', teal='#199fa3';
  for(const [x,z] of [[1.91,-6.08],[1.92,-7.55],[.56,-7.71],[1.48,-2.9],[-1.56,-6.39],[-1.6,-5],[-1.61,-3.68],[-1.48,-3.09],[-1.59,-1.55]]) {
    b.lathe(glass,x,z,.76,[[.036,0],[.038,.106],[.02,.144],[.02,.179]],7);
    for(let i=0;i<4;i++) {
      const u=x+.073*cos(i*2.39),v=z+.066*sin(i*2.39),y=1.08+.032*sin(43*z+i);
      b.rod('#70903b',[x,.778,z],[u,y,v],.003,.003,3);
      b.lathe(i%2?'#e7c341':'#c62469',u,v,y,[[.007,-.035],[.041,.014],[.01,.003]],5);
    }
  }
  for (let i=0;i<5;i++) {
    const z=-1.34-1.31*i, x=-1.65+.14*sin(i*4);
    b.lathe(i%2?china:'#5097ad',x,z,.76,[[.106,0],[.148,.025],[.146,.035],[.103,.012],[0,.012]],12);
    b.box(['#efbfd3','#f5db82','#abdce3'][i%3],-1.88,.76,z-.292,.202,.019,.205);
    b.box('#bcb7af',-1.87,.78,z-.29,.017,.007,.158);
    b.box('#272432',-1.286,.76,z-.29,.144,.012,.09);
    b.lathe(glass,-1.9,z+.181,.76,[[.033,0],[.041,.15],[.036,.15]],7);
    b.disc('#d4b273',-1.9,z+.181,.771,.03,.03,.096,7);
    b.rod(ink,[-1.91,.8,z+.181],[-1.878,.975,z+.215],.003);
  }
  for (const [x,z] of [[1.68,-6.27],[1.26,-2.63],[-1.34,-2.25],[-1.84,-4.88]]) {
    b.lathe(china,x,z,.76,[[.05,0],[.09,.014],[.081,.018],[0,.009]],10);
    b.lathe(teal,x,z,.77,[[.033,0],[.057,.04],[.06,.074],[.055,.075]],10);
    b.disc('#d7a674',x,z,.838,.055,.055,.005,10);
    const handle=t=>[x-.052-.032*sin(t),.81+.022*cos(t),z];
    for(let j=0;j<5;j++) b.rod(teal,handle(j*PI/5),handle((j+1)*PI/5),.005,.005,4);
  }
}

function canopy(b) {
  const bark='wood:#735c44', leaf=['#476829','#6e833d','#819943','#446736','#305931','#97a35e'];
  b.lathe('stone:#a87757',2.31,-1.18,0,[[.32,0],[.407,.46],[.43,.47],[.43,.533],[.374,.536]],14);
  b.disc('#4e3827',2.31,-1.18,.475,.387,.387,.021,14);
  const fork=[2.09,2.34,-1.38];
  b.rod(bark,[2.32,.476,-1.18],fork,.158,.108,8);
  b.lathe('#88604c',2.48,-3.59,.408,[[.15,0],[.21,.29],[.22,.3],[.22,.345],[0,.345]],10);
  const ends=[[-1.96,2.94,-1.15],[-1.38,3.78,-1.56],[-1.63,2.76,-3.2],[-.42,2.92,-3.73],
    [.04,2.78,-2.29],[1.7,2.56,-3.61],[2,4.22,-2],[2.11,2.13,-2.74],[1.16,3.34,-1.08],
    [2.12,1.29,-1.49],[2.35,1.31,-3.59],[-.93,2.85,-2.39]];
  ends.forEach(([x,y,z],i)=>{
    const elbow=i===10?[2.42,1,-3.6]:[(x+2.09)*.5,(y+2.34)*.5+.48,(z-1.38)*.5];
    b.rod(bark,i===9?[2.27,.64,-1.22]:i===10?[2.48,.74,-3.59]:fork,elbow,.063,.041,6);
    b.rod(bark,elbow,[x,y,z],.042,.014,5);
    for(let j=0;j<7;j++){
      const a=i*13+j*2.4, u=Math.min(2.47,x+.39*cos(a)), v=z+.34*sin(a), h=y+.283*sin(6*a);
      b.rod(bark,[x,y,z],[u,h,v],.019,.005,4);
      for (let k=0;k<12;k++) {
        const t=k*2.4+a, l=.25+.122*sin(2*t+j), drop=.1+.192*cos(t*5);
        const p=(d,w,s)=>[u+d*l*cos(t)-w*sin(t),h-drop*d+s,v+d*l*sin(t)+w*cos(t)];
        const tint=(i===5 || i===7) && k%4===0?'#ce9e48':leaf[(k+i+j)%6];
        for(const s of sides) b.quad(tint,p(0,0,0),p(.3,s*.127,-.02),p(.72,s*.084,-.035),p(1,0,-.02));
      }
    }
  });
}

function coffeeBar(b) {
  const box=(...p)=>b.box(...p), pine='wood:#e5be86', glow='glow:#fff1b8';
  box(wall,-1.19,0,-10.91,3.29,.993,.67);
  box(oak,-1.19,.993,-10.9,3.31,.048,.79);
  box(wall,.705,0,-11.53,.5,2.91,2.09);
  box(oak,.706,1.02,-10.455,.32,1.89,.06);
  for (let i=0;i<6;i++) box(oak,.71,1.11+i*.32,-10.35,.355,.043,.19);
  box(wall,2.695,0,-11.02,.29,2.91,.4);
  const arch=(i,z,top=false)=>[1.7525+.7975*cos(PI*i/16),top?2.91:1.84+.7975*sin(PI*i/16),z];
  for(let i=0;i<16;i++){
    for (const z of [-10.82,-11.22]) b.quad(wall,arch(i,z),arch(i+1,z),arch(i+1,z,true),arch(i,z,true));
    b.quad(wall,arch(i,-10.82),arch(i+1,-10.82),arch(i+1,-11.22),arch(i,-11.22));
  }
  // Leave the left opening into prep below the two full-width shelves.
  box(wall,.63,0,-12.53,4.42,2.91,.1);
  box(wall,-2.747,0,-12.53,.186,2.91,.1);
  box(wall,-2.117,1.974,-12.53,1.074,.936,.1);
  box('metal:#564f43',-2.11,0,-13.207,1.15,2.2,.05);
  box(pine,-1.575,1.3,-12.362,.045,1.27,.235);
  box(pine,-2.68,1.97,-12.362,.044,.6,.235);
  const teas=['#542d26','#6d7340','#964c34','#ba8d5b','#e0b271','#866947','#361d28','#69714b'];
  for(let j=0;j<5;j++){
    const y=1.33+j*.308;
    box(pine,j<2?-.658:-1.23,y,-12.36,j<2?1.79:2.936,.036,.235);
    box(pine,.346,y,-12.07,.216,.036,.814);
    if(j===4) break;
    const n=j<2?12:20;
    for(let i=0;i<n+5;i++) {
      const side=i>=n, x=side?.336:.159-i*.143, z=side?-12.376+(i-n)*.148:-12.354;
      const h=.194+.036*sin(2.3*i+j);
      if (j===3 || (j===2 && !side && i>11)) {
        box('fabric:#f9f2d9',x,y+.036,z,.119,.228,.106);
        box('#d7c6a9',x,y+.253,z,.122,.028,.074);
        box('#c9aa81',x-(side?.062:0),y+.08,z+(side?0:.056),side?.005:.076,.091,side?.068:.005);
        box('#fff9ec',x-(side?.066:0),y+.09,z+(side?0:.06),side?.005:.058,.071,side?.05:.005);
      } else {
        b.disc(teas[(i*3+j)%8],x,z,y+.036,.055,.055,h,7);
        b.lathe(glass,x,z,y+.036,[[.062,0],[.062,h],[.05,h+.017]],7);
        b.disc('metal:#aaa597',x,z,y+h+.053,.052,.052,.018,7);
        if(!side && j!==2) b.quad('#ece6ce',[x-.03,y+.086,z+.063],[x+.03,y+.086,z+.063],[x+.03,y+.13,z+.063],[x-.03,y+.13,z+.063]);
      }
    }
  }
  // Cold drip frame: tap above a second cylinder, pot below.
  for(const s of sides) for(const t of sides) b.rod(ink,[-2.43+.138*s,1.041,-10.83+.14*t],[-2.43+.138*s,2.27,-10.83+.14*t],.017);
  for(const y of [1.076,1.461,1.816,2.18]) box(ink,-2.43,y,-10.83,.34,.026,.338);
  for(const y of [1.106,1.57,1.892]){
    b.lathe(glass,-2.43,-10.83,y,[[.042,0],[.098,.03],[.108,.28],[.074,.286]],12);
    b.rod('metal:#bfae84',[-2.43,y-.08,-10.83],[-2.43,y,-10.83],.009);
  }
  b.disc('#512e21',-2.43,-10.83,1.106,.094,.094,.143,10);
  for(const y of [1.55,1.91]) box(wall,-2.724,y,-11.63,.23,.034,1.07);
  for(let i=0;i<5;i++) b.lathe(i%2?'#73aca6':'#fff3dc',-2.706,-11.31-.16*i,1.584,[[.035,0],[.057,.069],[.05,.069]],8);
  box('metal:#565752',-1.72,1.041,-11.019,.58,.278,.365);
  box('metal:#99938b',-1.72,1.044,-10.744,.57,.036,.186);
  box('metal:#c7bbb0',-1.72,1.232,-10.806,.577,.068,.063);
  for(let i=0;i<8;i++) box(ink,-1.959+i*.068,1.25,-10.77,.035,.02,.018);
  b.lathe('metal:#bf7147',-1.63,-11,1.319,[[.147,0],[.121,.072],[.049,.101],[.019,.131]],10);
  b.lathe(ink,-1.88,-11,1.319,[[.06,0],[.04,.126],[.076,.22],[0,.22]],10);
  for (const s of sides) b.rod(ink,[-1.73+s*.122,1.201,-10.84],[-1.73+s*.122,1.185,-10.635],.015,.026);
  box('#f3ecde',-1.31,2.854,-11.995,2.74,.043,.046);
  for(let i=0;i<6;i++) {
    const x=-2.593+i*.498;
    b.rod(ink,[x,2.86,-11.995],[x+.033,2.755,-12.04],.039);
    b.rod(glow,[x+.033,2.755,-12.04],[x+.035,2.742,-12.045],.037);
  }
  for(let i=0;i<4;i++) {
    const x=-2.04+.607*i, y=i===1?2.178:2.263, z=-10.73;
    b.lathe(ink,x,z,2.868,[[0,0],[.068,0],[.068,.042]],10);
    b.rod(ink,[x,2.87,z],[x,y+.12,z],.006);
    b.lathe(oak,x,z,y,[[.073,.028],[.043,.133],[.009,.14]],12);
    b.ball(glow,x,y-.02,z,.045,.06,.045,8);
    const loop=j=>{
      const t=PI*j/8,r=[.08,1,.99,.65][i],k=i===2?1/Math.max(.78,Math.abs(sin(t)),Math.abs(cos(t))):1,d=.151*sin(t)*k;
      return [x+r*d,y-.125+.156*cos(t)*k,z+d*(1-r)];
    };
    for(let j=0;j<16;j++) b.rod(ink,loop(j),loop(j+1),.003,.003,4);
    b.lathe('metal:#716747',x,z,y-.318,[[0,0],[.05,.006],[.069,.048],[.059,.047]],9);
  }
}
