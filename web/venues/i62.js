// Le Bistrot Pop, Afshar alley. Gallery numbers below are Balad's image IDs.
const tables = [[-3.39,-2.27,4],[-.78,-2.25,4],[3.58,-2.27,2],[-3.37,-5.34,2],[-1.46,-5.34,2],[3.55,-5.52,4]];
export const venue = {
  name: 'Le Bistrot Pop', fa: 'کافه لبیسترو پاپ',
  // review_photo 45487, 62147/8/50, 20231; poi_photo 747624, 311430–7, 293459/60, 3034411.
  photos: ['https://balad.ir/p/PRlnMe8zbTFdV9/gallery'],
  observed: 'Balad’s عمارت بیستروپاپ in Afshar off Somayeh, Tehran, is 13 m from the pin. The ribbon-gate plaque names Le Bistrot Pop and Somayeh/Villa. Arched black mesh, drip-painted hanging tins, open parasol court, striped awning, ladder chairs, timber slider with tilted black script and bulb-studded Pop on turquoise, and a dark bar with looped cabinet tracery.',
  estimated: 'Open-air arrangement from the earlier courtyard photos, without the later grey cover. Width, mesh repeats, seating distances and position of the signed doorway relative to the gate inferred. Compressed ground-floor bar beyond; the upper gallery and stairs are outside this cut.',
  width: 9.6, depth: 12, entry: 1.83, eye: [1.35,-2.05,.033], aim: [.46,-7.5],
  solids: [[0,-11.91,4.8,.09],[-4.71,-6,.09,6],[4.71,-6,.09,6],
    [-1.84,-.43,2.88,.41],[3.63,-.44,1,.43],[-1.81,-7.61,2.84,.12],[3.62,-7.61,1,.12],
    [.04,-7.19,.76,.32],[3.53,-7.29,.62,.22],[-3.07,-7.17,1.44,.27],
    [-.38,-4.47,.24,.25],[2.99,-4.08,.23,.22],[-2.15,-3.36,.29,.26],[-4.25,-5.34,.04,.04],
    ...tables.map(([x,z,n]) => [x,z,n===4?.94:.53,.91]),
    [2.26,-10.36,2.25,.42],[2.15,-11.54,2.37,.29],[-2.47,-10.71,1.82,1.04]],
};

const {sin,cos,PI,hypot,sqrt} = Math, tau = 2*PI;
const iron='metal:#312e31', black='#221c1e', oak='wood:#975b35', dark='wood:#4f291f', cherry='wood:#491f19',
  gold='metal:#d69c51', pane='glass:#b5d7d9', lamp='glow:#ffdf91', jade='wood:#2caaa9', pink='#ff86b0';
const rnd=i=> (sin(52.73*i+3.1)*8719)%1*.5+.5;

// Two different kinds of channel lettering: dark backlit strokes and a
// much deeper yellow metal stroke with incandescent lamps following its curve.
function marquee(b) {
  const X=u=>-1.31+u*.00246, Y=v=>3.983-v*.00248;
  b.rod('#51c0c6',[1.18,3.21,-7.52],[1.18,3.21,-7.455],.58,.58,36);
  const rim=(i,r)=>[1.18+r*cos(tau*i/36),3.21+r*sin(tau*i/36),-7.452];
  for(let i=0;i<36;i++) b.quad('#a7f2e3',rim(i,.555),rim(i,.546),rim(i+1,.546),rim(i+1,.555));
  function stroke(r,[x,y,...path],level=0) {
    const pop=r>20, front=(pop?-7.335:-7.424)+level*.003, back=pop?-7.45:-7.508;
    const pts=[[x,y]];
    for(let i=0;i<path.length;i+=4) {
      const [u,v,w,h]=path.slice(i,i+4), n=Math.max(2,Math.ceil((hypot(u-x,v-y)+hypot(w-u,h-v))/36));
      for(let j=1;j<=n;j++) {
        const t=j/n,a=1-t;
        pts.push([x*a*a+2*u*t*a+w*t*t,y*a*a+2*v*t*a+h*t*t]);
      }
      x=w; y=h;
    }
    let prev, light=level===2?18:11;
    for(let i=0;i<pts.length;i++) {
      const [u,v]=pts[i], [a,c]=pts[i-1]||pts[i], [d,e]=pts[i+1]||pts[i];
      const k=r/hypot(e-c,d-a), dx=(e-c)*k, dy=(a-d)*k;
      const p=(s,z)=>[X(u+s*dx),Y(v+s*dy),z], next=[p(-1,front),p(1,front),p(1,back),p(-1,back)];
      if(!i || i===pts.length-1) b.quad(gold,...next);
      if(i) {
        b.quad(pop?'#ffa821':'#292328',prev[0],prev[1],next[1],next[0]);
        for(const [j,l] of [[1,2],[3,0]]) b.quad(pop?'metal:#bf671e':'#f5a324',prev[j],prev[l],next[l],next[j]);
        const len=hypot(u-a,v-c);
        for(;light<len;light+=pop?38:106) {
          const cx=X(a+(u-a)*light/len), cy=Y(c+(v-c)*light/len);
          if(pop) b.lathe('glow:#ffe591',cx,front+.011,cy-.024,[[0,0],[.025,.016],[.024,.034],[0,.048]],5);
          else b.box('glow:#ffb32a',cx,cy-.017,-7.491,.042,.034,.019);
        }
        light-=len;
      }
      prev=next;
    }
  }
  stroke(10,[99,395,137,478,61,462,4,435,71,354,125,296,178,327,211,361,144,394,216,378,198,440,172,500,130,461]);
  stroke(11,[57,500,108,532,125,437,143,294,195,286],1);
  stroke(10,[239,357,204,472,241,441,258,429,283,359,299,321,320,350],1);
  b.rod(black,[X(244),Y(334),-7.51],[X(244),Y(334),-7.42],.03,.03,10);
  stroke(10,[282,360,337,403,295,426,275,433,265,420,316,441,351,358,366,283,379,274],2);
  stroke(10,[379,275,327,411,376,391,398,381,435,273,423,303,410,364,436,263,465,263,450,318,497,289],1);
  stroke(8,[341,322,368,309,404,296],3);
  stroke(10,[540,231,515,222,494,292,480,358,523,323,543,303,551,254,549,221,540,231,551,273,602,233,619,177,636,155]);
  stroke(9,[635,156,562,322,625,270,651,246,674,189],1);
  stroke(8,[587,213,628,194,658,178],3);
  stroke(32,[925,148,897,305,856,519]);
  stroke(30,[803,310,817,252,853,281,906,323,832,367,696,427,718,268,753,116,890,90,1042,57,1025,215,1006,365,869,400],1);
  stroke(29,[1110,222,1047,237,1036,330,1036,421,1116,364,1164,329,1160,249,1158,210,1110,222],2);
  stroke(27,[1240,216,1202,333,1181,463],1);
  stroke(26,[1232,268,1353,135,1331,273,1316,380,1206,356],2);
}

// Individual leaves over a shaded core, with denser flower heads at the tips.
function shrub(b,x,y,z,w,h,d,n,flower='') {
  b.lathe('#30532e',x,z,y-h,[[0,0],[.79*w,.54*h],[.86*w,1.32*h],[0,2*h]],7,d/w);
  for(let i=0;i<n;i++) {
    const t=i*2.4+x, v=2*(i+.5)/n-1,r=sqrt(1-v*v), a=cos(t), c=sin(t), s=.45*w+.014;
    const u=x+w*a*r, l=y+h*v, q=z+d*c*r, f=flower && v>.42;
    const mat=f?(i%4?flower:'#ffb887'):['#638142','#305928','#9cad5f','#497332','#244828'][i%5];
    b.quad(mat,[u-s*a,l-s*.45,q-s*c],[u-s*c*.54,l+s*.59,q+s*a*.54],
      [u+s*a,l+s*(rnd(i)-.6),q+s*c],[u+s*c*.54,l-s*.24,q-s*a*.54]);
  }
}
function tin(b,x,y,z,flower) {
  b.disc('metal:#54217b',x,z,y,.114,.114,.211,10);
  b.disc(pink,x,z,y+.16,.118,.118,.066,10);
  for(let i=0;i<11;i++) {
    const p=(t,h)=>[x+.116*sin(t),y+h,z+.116*cos(t)], t=i*.26-1.3, h=.012+.133*rnd(i+x);
    b.quad(pink,p(t-.085,.173),p(t+.085,.173),p(t+.023,h),p(t-.024,h));
  }
  shrub(b,x,y+.282,z,.119,.122,.106,20,flower);
}

function alley(b,sign) {
  const box=(...a)=>b.box(...a), z=-.67;
  box(iron,-1.84,2.33,z,5.81,.116,.091); box(iron,-1.84,2.16,z,5.81,.06,.062);
  box(iron,-1.84,.09,z,5.81,.08,.066); box(iron,-1.84,1.47,z,5.81,.046,.043);
  for(let i=0;i<=8;i++) box(iron,-4.7+.715*i,0,z,i%4?.044:.088,2.42,.09);
  // Eight inset wire arches. The wish ribbons are layered, folded and tied at different heights.
  const ribbon=['#ff466e','#e53337','#ffbe20','#46a2de','#f279ae','#eeebcd','#ff7951','#a274c6'];
  for(let i=0;i<8;i++) {
    const x=-4.3425+i*.715,p=(a,r)=>[x+r*cos(a),1.85+r*sin(a),z+.056];
    for(let j=0;j<10;j++) b.quad(iron,p(j*PI/10,.314),p(j*PI/10,.276),p((j+1)*PI/10,.276),p((j+1)*PI/10,.314));
    for(const s of [-1,1]) box(iron,x+s*.295,.14,z+.043,.035,1.71,.034);
    for(let j=-5;j<=5;j++) {
      const u=x+j*.052,h=1.85+sqrt(.28**2-(u-x)**2);
      b.quad(iron,[u,.14,z],[u+.006,.14,z],[u+.006,h,z],[u,h,z]);
    }
    for(let j=0;j<29;j++) {
      const h=.16+j*.07,r=h<1.85?.29:sqrt(.28**2-(h-1.85)**2);
      b.quad(iron,[x-r,h,z+.009],[x+r,h,z+.009],[x+r,h+.008,z+.009],[x-r,h+.008,z+.009]);
    }
    if(i<4) continue;
    for(let j=0;j<(i===4?20:49);j++) {
      const k=j+i*113, u=x+.46*(rnd(k)-.5), h=2.06-.94*rnd(k+9), len=.34+.49*rnd(k+6);
      const end=(l,s)=>[u+.056*sin(l+k)+s*.018,h-l*len/3,-.578+.065*rnd(k+13)+.022*cos(k+2*l)];
      for(let l=0;l<3;l++) b.quad('fabric:'+ribbon[k%8],end(l,-1),end(l,1),end(l+1,1),end(l+1,-1));
    }
  }
  box(dark,-2.892,0,-.335,3.57,.18,.55);
  for(let i=0;i<19;i++) b.lathe(i%2?'#b8aea2':'#dfceba',-4.53+i*.181,-.156,.18,[[.089,0],[.092,.047],[.039,.109],[0,.117]],5);
  for(let i=0;i<7;i++) shrub(b,-4.35+i*.48,.86+.22*rnd(i),-.424,.27,.54+.48*rnd(i),.213,52);
  for(const x of [-.9,-.42,.23,.79]) {
    const tall=x===.23;
    b.lathe(tall?'#6a4737':'#333133',x,-.278,0,[[.139,0],[.196,.29],[.21,.31],[.21,.35],[0,.35]],9);
    if(tall) box(oak,x,.34,-.278,.042,.57,.047);
    shrub(b,x,tall?1.05:.42,-.29,.165,tall?.55:.15,.155,32);
  }
  box(iron,.7,1.04,-.468,.474,.62,.026); box('metal:#dcc9ab',.7,1.06,-.447,.433,.58,.021);
  sign(.7,1.536,-.433,.375,.104,'بنای تاریخی بیستروپاپ','LE BISTROT POP','transparent','#271d25');
  for(let i=0;i<15;i++) box('#584943',.7+.023*rnd(i),1.104+i*.023,-.431,.373-.046*rnd(i),.005,.004);
  // Lantern posts and iron outriggers with red bulbs and paint-pot planters.
  for(const x of [-4.38,-2.84,-1.31,.27]) {
    b.lathe(iron,x,z,2.385,[[.094,0],[.031,.163],[.079,.197]],6);
    b.lathe(lamp,x,z,2.58,[[.07,0],[.106,.198]],6);
    b.lathe(iron,x,z,2.768,[[.139,0],[.041,.074],[0,.154]],6);
    for(const s of [-1,1]) b.rod(iron,[x+s*.065,2.58,z],[x+s*.104,2.773,z],.011,.011,4);
    box(iron,x,2.346,-.39,.03,.038,.62);
    b.rod(iron,[x,2.04,z],[x,2.356,-.21],.014,.014,5);
    b.lathe(iron,x,-.136,2.249,[[.127,0],[.05,.038],[.041,.11]],9);
    b.ball('glow:#ff5035',x,2.205,-.136,.056,.075,.056,6);
    for(const s of [-1,1]) b.rod(iron,[x+s*.091,1.883,-.3],[x,2.346,-.3],.005,.005,3);
    tin(b,x,1.67,-.3,'#ea263f');
  }
  box(dark,3.633,0,z,2.045,3.7,.157);
  for(let i=0;i<25;i++) box(i%3?oak:'wood:#804529',3.633,.148*i,z+.097,2.044,.14,.05);
  box(jade,3.1,0,-.31,.5,.241,.39); shrub(b,3.1,.382,-.372,.26,.226,.183,46);
  box(iron,1.83,2.347,z,1.66,.102,.107);
  box(iron,1.83,2.438,-.748,1.66,.209,.132);
  box(iron,1.83,2.483,-.344,1.665,.027,.421);
  for(let i=0;i<20;i++) {
    const p=(j,k)=>[.937+j*.09,2.64+.57*sin(k*PI/12),-.82+.656*cos(k*PI/12)];
    for(let k=0;k<6;k++) b.quad(i%2?'fabric:#7f7851':'fabric:#fff2ce',p(i,k),p(i+1,k),p(i+1,k+1),p(i,k+1));
    b.quad(i%2?'#7f7851':'#fff2ce',p(i,0),p(i+1,0),p(i+1,-1),p(i,-1));
    if(i%2) b.ball(lamp,.937+i*.09,2.457,-.337,.036,.047,.036,5);
  }
}

function court(b) {
  const box=(...a)=>b.box(...a);
  for(const [x,z,n] of tables) {
    const color=x>3 && z<-4;
    for(const i of [-1,1]) for(const j of [-1,1]) box(dark,x+i*.39,0,z+j*.336,.061,.705,.061);
    box(color?jade:oak,x,.695,z,.943,.055,.82);
    box(color?'#6dc6c7':'#4a2d24',x,.75,z,.937,.015,.814);
    b.floor(pane,x,z,.94,.814,.768);
    box(black,x+.207,.769,z,.13,.115,.118);
    box('#efe4c8',x+.207,.874,z,.095,.044,.024);
    // Ladder backs with the raked rear legs continuous up to the top rail.
    for(let i=0;i<n;i++) {
      const u=i<2?1:0, v=1-u, t=i%2?1:-1, a=x+v*t*.706,c=z+u*t*.652;
      const m=color?['#a79ad6','#6a5a9a','#e7d856',jade][i]:i%2?oak:'wood:#77402a';
      for(const s of [-1,1]) {
        box(m,a+u*s*.18-v*t*.166,0,c+v*s*.18-u*t*.166,.041,.44,.041);
        const p=(j,k,h)=>[a+u*(s*.18+j)+v*t*(.159+k+h*.074),h,c+v*(s*.18+j)+u*t*(.159+k+h*.074)];
        for(const j of [-.02,.02]) {
          b.quad(m,p(j,-.02,0),p(j,.02,0),p(j,.02,.935),p(j,-.02,.935));
          b.quad(m,p(-.02,j,0),p(.02,j,0),p(.02,j,.935),p(-.02,j,.935));
        }
        b.quad(m,p(-.02,-.02,.935),p(-.02,.02,.935),p(.02,.02,.935),p(.02,-.02,.935));
      }
      box(m,a,.416,c,.41,.05,.402);
      for(const h of [.585,.711,.846]) box(m,a+v*t*(.16+.074*h),h,c+u*t*(.16+.074*h),.039+u*.318,h>.8?.084:.046,.039+v*.318);
    }
  }
  // The parallel guides and drop valances of the freestanding double awning.
  for(const x of [-4.25,-.94]) box(iron,x,0,-5.34,.067,2.77,.067);
  for(const s of [-1,1]) {
    box(iron,-2.62,2.321,-5.34+s,3.58,.04,.055);
    for(let i=0;i<38;i++) {
      const x=-4.425+i*.095,z=-5.34+s, mat=i%2?'fabric:#ffcc49':'fabric:#343342';
      b.quad(mat,[x,2.82,-5.34],[x+.095,2.82,-5.34],[x+.095,2.37,z],[x,2.37,z]);
      b.quad(mat,[x,2.37,z],[x+.095,2.37,z],[x+.095,2.17,z],[x,2.17,z]);
    }
  }
  box(iron,-2.62,2.767,-5.34,3.68,.066,.094);
  for(const [x,z,r] of [[-3.39,-2.27,1.216],[-.78,-2.25,1.28],[3.55,-5.52,1.109]]) {
    const green=x>0;
    if(green) {
      const arm=i=>[x+.946*sin(i*PI/12),1.525+1.339*cos(i*PI/12),z];
      for(let i=0;i<6;i++) b.rod('#7779a7',arm(i),arm(i+1),.027,.027,5);
      box(iron,x+.946,0,z,.05,1.54,.05);
    } else box(dark,x,0,z,.045,2.865,.045);
    for(let i=0;i<8;i++) {
      const p=(j,t)=>[x+r*t*cos(j*PI/4),2.809-.52*t,z+r*t*sin(j*PI/4)];
      const mat=green?['fabric:#697555','fabric:#87916c']:['fabric:#af282a','fabric:#d54236'];
      b.quad(mat[i%2],p(i,0),p(i,1),p(i+1,1),p(i,0));
      b.quad(iron,p(i,.04),p(i,1),p(i,1).map((a,j)=>j===1?a-.019:a),[x,2.756,z]);
    }
  }
  box('#6e503f',3.24,2.79,-2.243,2.83,.078,3.18);
  for(const x of [1.85,3.18,4.52]) box(iron,x,2.734,-2.25,.049,.059,3.236);
  box('glow:#ffbd66',3.245,2.71,-3.816,2.77,.024,.021);
  for(const [x,z,m] of [[-.38,-4.47,'#ad97d4'],[2.99,-4.08,'#70b1c6'],[-2.15,-3.36,black]]) {
    b.lathe(m,x,z,0,[[.13,0],[.2,.405],[.219,.44],[0,.44]],8);
    box(dark,x,.434,z,.049,.52,.049);
    shrub(b,x,1.14,z,.313,.566,.294,70);
  }
  for(let i=0;i<6;i++) {
    const x=-4.14+.438*i;
    box(i%2?'wood:#856043':oak,x,.123,-7.24+i%2*.116,.433,1.837,.081);
    for(const y of [.22,1.46]) box(dark,x,y,-7.185+i%2*.116,.371,.36,.065);
    for(const y of [.24,1.48]) box('#c19b71',x,y,-7.142+i%2*.116,.331,.32,.034);
  }
}

function entrance(b,sign) {
  const box=(...a)=>b.box(...a);
  for(const [x,y,w,h] of [[-1.795,0,5.65,2.4],[3.625,0,1.99,2.4],[0,2.4,9.24,1.8]]) {
    box(dark,x,y,-7.635,w,h,.192);
    for(let i=0;i<h/.15;i++) box([oak,'wood:#ae6f46','wood:#8b4e2e','wood:#9e6139'][i%4],x,y+.15*i+.004,-7.54,w,.141,.04);
  }
  box('metal:#c7c1af',1.004,2.305,-7.458,3.35,.098,.132);
  b.quad(pane,[-.59,.01,-7.406],[.976,.01,-7.406],[.976,2.32,-7.406],[-.59,2.32,-7.406]);
  for(const x of [-.59,.976,2.626]) box(gold,x,0,-7.406,.023,2.31,.03);
  box(iron,.921,.824,-7.331,.042,.56,.05);
  for(const y of [.847,1.35]) box(iron,.921,y,-7.37,.042,.035,.114);
  marquee(b);
  // The three square enamel plates, monochrome theatre poster, red arrow and blue notice behind the slider.
  for(const [y,m,txt] of [[2.093,'#493522','PIMENTS'],[1.689,'#f3c342','Sandwich'],[1.285,'#211d1e','MENU']]) {
    box(m,-1.02,y-.181,-7.495,.362,.362,.034);
    sign(-1.02,y+.092,-7.472,.318,.08,'',txt,'transparent',y>2?'#e78240':'#fff4d2');
    b.rod(y>2?'#c33022':'#d38835',[-1.02,y-.058,-7.48],[-1.02,y-.058,-7.456],.094,.088,8);
    if(y<2) for(const [h,c] of [[0,'#8a301c'],[.023,'#dde38b'],[.04,'#38692d']]) box(c,-1.02,y-.08+h,-7.448,.175,.017,.007);
  }
  box('#d7dee2',-.24,1.393,-7.49,.513,.78,.024); box('#273876',.668,1.664,-7.49,.265,.44,.024);
  for(const s of [-1,1]) {
    const x=-.24+s*.244;
    b.quad('#8595a3',[x,1.52,-7.472],[x,2.15,-7.472],[-.24+s*.04,1.933,-7.472],[-.24+s*.04,1.84,-7.472]);
    for(let j=0;j<4;j++) box('#485268',x-s*j*.043,1.653+j*.05,-7.46,.024,.371-j*.076,.012);
  }
  for(let i=0;i<11;i++) box('#b7cfee',.668,1.713+i*.026,-7.468,.204,.005,.006);
  b.quad('#cd2334',[.09,1.82,-7.463],[.127,1.823,-7.463],[.208,2.09,-7.463],[.16,2.08,-7.463]);
  sign(.347,1.892,-7.45,.232,.081,'','WISH','transparent','#bf252d');
  b.disc(iron,.07,-7.166,0,.063,.063,.776,8); b.disc('#617870',.07,-7.166,.765,.626,.248,.041,12);
  for(const x of [-.322,.046,.414]) {
    b.disc(x<0?'#dce4e5':'#63bcee',x,-7.16,.81,.149,.149,.23,10);
    if(x>0) shrub(b,x,1.13,-7.16,.14,.136,.14,18);
    else for(const i of [-1,0,1]) b.ball('#679958',x+i*.1,1.21-.083*i*i,-7.16,.084,.144,.041,6);
  }
  box('plaster:#454240',3.51,.07,-7.482,1.08,2.2,.06);
  for(let j=0;j<4;j++) {
    box(iron,3.51,.149+j*.505,-7.308,.94,.029,.272);
    for(const x of [3.304,3.72]) tin(b,x,.18+j*.505,-7.31,'');
  }
}

function salon(b) {
  const box=(...a)=>b.box(...a);
  box('wood:#663e29',0,-.14,-9.85,9.6,.14,4.3);
  box('plaster:#7e3030',0,0,-11.91,9.24,4.2,.18);
  box(dark,0,2.868,-9.855,9.24,1.332,4.25);
  // Narrow hexagonal ceiling mouldings over the bar.
  for(let i=0;i<10;i++) for(let j=0;j<6;j++) {
    const p=(a,r)=>[.16+i*.441+r*cos(a*PI/3),2.849,-8.13-j*.509-i%2*.254+r*sin(a*PI/3)];
    for(let k=0;k<6;k++) b.quad(cherry,p(k,.251),p(k,.278),p(k+1,.278),p(k+1,.251));
  }
  for(const z of [-8,-9.53,-11.35]) box(cherry,0,2.756,z,9.24,.118,.121);
  box('wood:#ad6736',2.24,0,-11.757,4.744,2.794,.113);
  box(cherry,2.24,0,-11.554,4.744,1.024,.312);
  box(cherry,2.24,1.273,-11.535,2.286,1.417,.329);
  for(const y of [1.73,2.17]) box(dark,2.24,y,-11.553,4.744,.043,.388);
  for(const y of [1.263,2.658]) box(lamp,2.24,y,-11.331,2.125,.022,.035);
  for(const x of [.103,.887,3.61,4.393]) box(gold,x,1.023,-11.514,.026,1.622,.026);
  for(let i=0;i<4;i++) {
    const x=1.433+i*.538;
    box('#362221',x,1.357,-11.355,.5,1.257,.033);
    for(const y of [1.423,1.844,2.272]) {
      box(oak,x,y-.03,-11.309,.491,.024,.094);
      for(const s of [-1,1]) {
        const u=x+s*.112;
        if(i===1 && y>2 || i===3 && s===-1) continue;
        if(i%2) b.lathe('#d6bc8d',u,-11.318,y,[[.031,0],[.03,.095],[.068,.165]],6,.68);
        else b.lathe('#e7d4be',u,-11.318,y,[[.064,0],[.077,.071],[.039,.128],[.052,.172]],6,.48);
      }
    }
    b.quad(pane,[x-.246,1.358,-11.241],[x+.246,1.358,-11.241],[x+.246,2.615,-11.241],[x-.246,2.615,-11.241]);
    for(const s of [-1,1]) {
      box(cherry,x+.255*s,1.315,-11.283,.042,1.352,.135);
      for(let j=0;j<12;j++) {
        const p=(k,t)=>[x+.139*s*cos(2*PI*k/12)+t,1.336+.108*k,-11.221];
        b.quad(dark,p(j,0),p(j,.018),p(j+1,.018),p(j+1,0));
      }
    }
    box(gold,x+(i%2?-.21:.21),1.92,-11.19,.019,.101,.046);
  }
  box(cherry,2.24,0,-10.36,4.312,1.068,.616);
  box('#2c1b19',2.24,1.068,-10.36,4.461,.089,.799);
  b.floor(pane,2.24,-10.36,4.453,.79,1.161);
  for(let j=0;j<7;j++) box(dark,.39+.616*j,.09,-10.032,.529,.803,.038);
  box('glow:#ffbd77',2.24,1.015,-10.03,4.226,.032,.031);
  b.rod(gold,[.119,.969,-9.923],[4.36,.969,-9.923],.03,.03,8);
  for(const x of [.152,1.55,2.93,4.312]) box(gold,x,.939,-9.99,.052,.054,.151);
  // Countertop hand mill with a brass flywheel and projecting crank.
  box(dark,1.065,1.163,-10.26,.233,.124,.23);
  box(gold,1.065,1.287,-10.26,.259,.017,.247);
  b.lathe(iron,1.065,-10.262,1.305,[[.069,0],[.048,.116],[.097,.183],[0,.183]],8);
  const wheel=(i,r)=>[1.065+r*cos(i*PI/9),1.46+r*sin(i*PI/9),-10.126];
  for(let i=0;i<18;i++) b.quad(gold,wheel(i,.137),wheel(i,.117),wheel(i+1,.117),wheel(i+1,.137));
  for(let i=0;i<18;i+=6) b.rod(gold,wheel(i,0),wheel(i,.124),.01,.008,4);
  b.rod(gold,[1.065,1.46,-10.255],wheel(0,0),.02,.024,6);
  b.rod(dark,wheel(6,.121),[1.004,1.565,-10.031],.012,.022,6);
  for(const x of [.606,2.24,3.874]) {
    box(iron,x,2.535,-10.227,.013,.342,.013);
    b.lathe('#cb2014',x,-10.227,2.116,[[.149,0],[.133,.263],[.085,.386],[.017,.443]],10);
    b.lathe('glow:#ff8c43',x,-10.227,2.108,[[0,0],[.145,.01],[.148,.024]],10);
  }
  // Gingham and tall buttoned upholstery at the edge of the dining room.
  box('fabric:#a55b3d',-2.46,.12,-11.55,3.59,1.31,.388);
  box('fabric:#9c4e31',-2.46,0,-11.073,3.59,.48,.59);
  for(let i=0;i<10;i++) for(const y of [.743,1.146]) box(dark,-4+i*.333,y,-11.349,.029,.035,.021);
  for(const x of [-3.43,-1.56]) {
    box(dark,x,0,-10.481,.13,.745,.13);
    b.disc('fabric:#ffdbbe',x,-10.481,.623,.53,.53,.135,16);
    for(let i=-5;i<=5;i++) {
      const t=i*.085,l=2*sqrt(.515**2-t*t);
      b.floor('fabric:#d07467',x+t,-10.481,.035,l,.76);
      b.floor('fabric:#c06058',x,-10.481+t,l,.035,.763);
    }
    box(cherry,x,0,-9.889,.422,.48,.406);
    box('fabric:#483230',x,.435,-9.719,.428,.604,.097);
    box(gold,x,1.78,-11.598,.313,.043,.228);
    for(const s of [-1,1]) b.lathe('glow:#ff9583',x+s*.149,-11.518,1.798,[[0,0],[.099,0],[.064,.163],[0,.163]],7);
  }
}

export function draw(b,sign) {
  b.box('tile:#c89e79',0,-.14,-3.85,9.6,.14,7.7);
  for(const s of [-1,1]) {
    b.box(s>0?oak:'stone:#b9a891',s*4.71,0,-4.117,.18,3.059,6.998);
    b.box(cherry,s*4.71,0,-9.785,.18,4.198,4.43);
  }
  alley(b,sign);
  court(b);
  entrance(b,sign);
  salon(b);
}
