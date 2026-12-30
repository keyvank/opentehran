// CafeYab: cafe-darbar-2 (courtyard plan), cafedarba-333 (cushion, table edge),
// cafe-darbar-1 (stairs), cafe5555 (through glass), cafe-darba-1111 (round lightbox).
export const venue = {
  name: 'Cafe Dar Bar', fa: 'کافه دربار',
  photos: ['https://www.cafeyab.com/guide/cafe-darbar'],
  observed: 'Darbar, 5 Amani Alley off Sepahbod Qarani by Karim Khan bridge, Tehran. The roster point is on Amani and the round sign matches the listing phone. Aqua courtyard, coloured inset tables, tree bed and palm, books between stair treads, framed books on teal, plaid chairs and salvaged doors in the dining room.',
  estimated: 'Historical view: CafeYab says closed. Its pin is about 137 m east of the roster, so the street address was used. Dimensions from pavers, chairs and treads; alignment of court, stair and room, gate, sign location, upper return and unseen edges inferred.',
  width: 7.84, depth: 15, entry: -1.45, eye: [-1.56, -0.58, -0.174], aim: [0.09, -5.35],
  solids: [
    [-3.86,-7.5,.06,7.5],[3.86,-7.5,.06,7.5],[0,-14.92,3.8,.08],
    [-3,-.07,.8,.07],[1.55,-.07,2.25,.07],[-3,-7.4,.8,.06],[1.55,-7.4,2.25,.06],
    [-3.01,-2.14,.49,1.02],[-3.01,-5.7,.49,1.12],[.59,-2.53,1.02,1.25],
    [1.32,-.55,1.35,.39],[3.16,-2.17,.54,1.07],[1.64,-4.29,.85,.86],[-3.42,-.58,.22,.22],
    [3.2,-4.74,.6,.6],[2.45,-6.25,1.04,.74],[.51,-5.84,.56,.58],
    [-2.89,-11.91,.91,2.93],[-1.35,-13.39,.65,1.45],[-1.74,-11.62,.24,.32],[.62,-14.27,1.32,.57],
    [2.83,-11.36,.97,3.13],[.24,-9.51,.46,.88],[.24,-11.65,.46,.88],
  ],
};

const { sin, cos, PI } = Math, both = [-1, 1];
const iron = 'metal:#26252a', white = 'metal:#f7f4e3', oak = 'wood:#ab7149', walnut = 'wood:#593325';
const paper = '#fff4da', gilt = 'metal:#cb9c59', cream = 'wood:#f1dfbf', light = 'glow:#fff1b7';
const leaves = ['#435122','#829039','#325126','#607129','#a7aa45'];
const covers = ['#f2e3c6','#a72d32','#e2ddd3','#2f655e','#282937','#ebd9b6','#76a2a3','#e6e3d8','#603835'];

export function draw(b, sign) {
  const box = b.box.bind(b), q = b.quad.bind(b), floor = b.floor.bind(b);
  const rod = (k,a,c,r,e=r,n=4) => b.rod(k,a,c,r,e,n);
  const front = (k,x,y,z,w,h) => q(k,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  function legs(k,x,z,w,d,y,r,s=.04) {
    for (const i of both) for (const j of both)
      rod(k,[x+i*(w+s),0,z+j*(d+s)],[x+i*w,y,z+j*d],r);
  }
  // In the overhead shot the long side runs about eighteen paving squares.
  const pool = 'plaster:#a3d3d4', trim = 'wood:#79abb4';
  box('concrete:#443731',0,-.128,-7.5,7.84,.12,15);
  for (let i=0; i<19; i++) for (let j=0; j<18; j++) {
    if (i>=16 && j>=10 && j<13) continue;
    floor(['stone:#c1ab8d','stone:#b69c81','stone:#d2bda5','stone:#ae987d'][(i*21+j*3+i*j*7+j*j)%4],(i-9)*.4,-.34-j*.4,.384,.384,0);
  }
  for (const s of both) {
    box(pool,s*3.86,0,-3.67,.12,2.66,7.34);
    box(trim,s*3.78,0,-3.74,.06,.17,7.2);
    for (let i=1;i<=6;i++) box(trim,s*3.785,.17,-i*1.12,.03,2.49,.033);
  }
  for (const [x,w] of [[-3,1.6],[1.55,4.5]]) {
    box(pool,x,0,-.07,w,2.55,.14);
    box(trim,x,0,-.159,w,.17,.038);
    box(trim,x,2.54,-.076,w,.055,.15);
  }
  for (const x of [-3.45,-2.23,-.67,.27,.87,2.13,3.39]) box(trim,x,.17,-.155,.035,2.37,.03);
  // Narrow pair of individually patterned tiles down the courtyard wall.
  for (let i=0;i<16;i++) {
    const x=.43+.28*(i%2), y=.325+.29*(i>>1), c=['#ba824b','#925437','#ddac5b','#705040','#b47648'][i%5];
    front(paper,x,y-.143,-.147,.276,.286);
    for (let a=0;a<8;a++) {
      const p=(u,r)=>[x+cos(u*PI/4)*r,y+sin(u*PI/4)*r,-.15];
      q(a%2 && i%3===0 ? gilt : c,p(a,.014),p(a-.47,.063),p(a,a%2?.141:.121),p(a+.47,.063));
    }
  }
  box(white,-.18,1.34,-.16,.135,.071,.04);
  for (const s of both) front(iron,-.18+s*.03,1.37,-.182,.016,.018);
  // Bent pipe chairs with three curved back slats; walnut chairs have a full back.
  function chair(x,z,t,pad) {
    const wood = !pad, k=wood ? 'wood:#80422a' : white;
    const p=(a,h,v)=>[x+a*cos(t)+v*sin(t),h,z-a*sin(t)+v*cos(t)];
    for (const i of both) for (const j of both)
      rod(wood?iron:k,p(.211*i,.004,.205*j),p(.168*i,j>0?.707:.425,j>0?.183:-.158),wood?.021:.015);
    const seat=wood?'fabric:#96704d':pad===1?'fabric:#fff1dc':pad===2?'fabric:#bb96c4':'fabric:#8b9b9e';
    for (const s of both) rod(k,p(-.214,.401,s*.175),p(.214,.401,s*.175),.017);
    q(seat,p(-.211,.447,-.21),p(.211,.447,-.21),p(.211,.447,.21),p(-.211,.447,.21));
    for (const i of both) {
      q(seat,p(-.211,.407,i*.21),p(.211,.407,i*.21),p(.211,.447,i*.21),p(-.211,.447,i*.21));
      q(seat,p(i*.211,.407,-.21),p(i*.211,.407,.21),p(i*.211,.447,.21),p(i*.211,.447,-.21));
      rod(k,p(.204*i,.4,-.08),p(.25*i,.656,-.063),.016);
    }
    const arc=(a,h=0)=>p(.25*sin(a),h||.66+.145*cos(a),.31*cos(a)-.054);
    for(let i=-5;i<5;i++) {
      const a=i*.32, c=a+.32;
      rod(k,arc(a),arc(c),wood?.022:.014);
      if(i>=-2 && i<2) for(let j=0;j<(wood?1:3);j++) {
        const h=.595+j*.062, u=h+(wood?.178:.047);
        q(wood?seat:k,arc(a,h),arc(c,h),arc(c,u),arc(a,u));
      }
    }
    if(pad===1) for (let j=0;j<7;j++) {
      const u=.143*cos(2.4*j),v=.139*sin(2.4*j),r=.027+.009*(j%3);
      q('#506043',p(u-r,.45,v-r),p(u,.45,v-r/2),p(u+r,.45,v+r),p(u-r,.45,v+r));
      q(j%2?'#b22056':'#ec8596',p(u-r,.452,v),p(u,.452,v-r),p(u+r,.452,v),p(u,.452,v+r));
      q('#ac2040',p(u-r*.35,.454,v),p(u,.454,v-r*.45),p(u+r*.65,.454,v),p(u,.454,v+r*.75));
    } else if(pad) for(let j=-2;j<3;j++)
      q(pad===2?'#e7cedc':'#ccd7d3',p(j*.08,.45,.207),p(j*.08+.006,.45,.207),p(j*.08+.006,.45,-.207),p(j*.08,.45,-.207));
  }
  // The tabletops read as painted door/window sashes under glass.
  const pink='wood:#e292bf', blue='wood:#0794b3', mint='wood:#b4e5d6', panes=['#196dbe','#79c683','#d9ab4e'];
  function inset(x,z,r,d,c) {
    const p=i=>[x+r*cos(i*PI/4),.757,z+d*sin(i*PI/4)];
    for (let i=0;i<8;i+=2) q(c,[x,.757,z],p(i),p(i+1),p(i+2));
  }
  for (const [x,z,w,d,k,pad] of [[.59,-2.53,.85,1.32,blue,1],[-3.01,-5.7,.87,1.04,pink,1],
    [3.16,-2.17,.86,.92,pink,2],[-3.01,-2.14,.96,.72,pink,2],[2.45,-6.25,.74,1.12,mint,3]]) {
    box(k,x,.689,z,w,.065,d);
    legs(iron,x,z,w*.42,d*.42,.695,.018);
    for(const s of both) {
      if(k===mint) chair(x+s*.612,z,s*PI/2,pad);
      else chair(x,z+s*(d/2+.24),s<0?PI:0,pad);
      if(k===blue) for(const j of both) chair(x+s*.723,z+.297*j,s*PI/2,1);
    }
    if(k===blue) {
      floor('#182c70',x,z,.292,.81,.758);
      for (let j=-2;j<3;j++) floor('#183b8e',x,z+j*.142,.286,.008,.76);
      for (const j of both) {
        inset(x,z+j*.525,.139,.079,'#bc842d');
        for(let i=-2;i<=2;i++) inset(x+j*.288,z+i*.25,.087,i%2?.113:.078,i%2?(i*j<0?'#472d22':'#be8928'):'#135793');
      }
    } else if (k===mint) {
      q(k,[x-.37,.754,z-.56],[x,.754,z-.84],[x+.37,.754,z-.56],[x,.754,z-.5]);
      inset(x,z-.256,.175,.186,'#655f8e');
      q('#155147',[x-.175,.757,z+.22],[x,.757,z-.015],[x+.175,.757,z+.22],[x,.757,z+.455]);
    } else if(d<.8) for(const j of both) inset(x+j*.21,z,.15,.145,'#424074');
    else for(let j=-1;j<2;j++) for(let i=-1;i<2;i++)
      floor(panes[(i-j+3)%3],x+i*w*.314,z+j*d*.314,w*.258,d*.263,.757);
    floor('glass:#a9e3ed',x,z,w-.016,d-.016,.763);
  }
  for (const [x,z,t] of [[1.64,-4.29,.92],[.79,-.56,.04]]) {
    b.disc(iron,x,z,.678,.338,.338,.041);
    b.disc('metal:#c5c6ad',x,z,.719,.331,.331,.014);
    legs(iron,x,z,.126,.126,.686,.019,.082);
    for(const s of both) chair(x+s*.532*cos(t),z+s*.532*sin(t),s*PI/2-t);
  }
  chair(2.14,-.58,-.35);

  // The garden close-up: board, red salad plate, mill, oil and cutlery.
  box(walnut,2.436,.767,-6.258,.622,.025,.506);
  b.lathe('#b71920',2.386,-6.256,.792,[[0,.003],[.131,.01],[.167,.034],[.172,.035]],18);
  for(let i=0;i<17;i++) {
    const a=2.4*i,r=i%3?.117:.057,x=2.386+cos(a)*r,z=-6.256+sin(a)*r;
    q(['#c8d55a','#667522','#99ab41'][i%3],[x-.038,.817,z],[x,.848,z-.051],[x+.034,.86,z],[x,.823,z+.055]);
    b.disc(['#c72922','#eee6b6','#46462a','#dda33e'][i%4],x,z,.841,.016,.014,.017,6);
  }
  box(paper,2.631,.792,-6.26,.136,.005,.209);
  for(const s of both) rod('metal:#c6c0b7',[2.63+s*.027,.802,-6.388],[2.63+s*.03,.803,-6.143],.007,.014);
  b.lathe('metal:#886122',2.35,-6.632,.764,[[.034,0],[.034,.108],[.014,.141],[.014,.179],[0,.179]],8);
  b.lathe(oak,2.44,-6.633,.764,[[.038,0],[.022,.075],[.042,.092],[.038,.122],[0,.138]],8);
  b.disc(paper,2.52,-6.634,.764,.029,.029,.066,8);

  // Tree square, clipped green border, palms and the fine overhanging sprays.
  function tuft(x,y,z,r,n) {
    for(let i=0;i<n;i++) {
      const a=i*2.4, h=.84-i/n, v=1-h*h, c=leaves[i%5];
      const p=(d,u,j)=>[x+r*(v*d*cos(a)+j*sin(a)),y+r*u,z+r*(v*d*sin(a)-j*cos(a))];
      for(const s of both) {
        q(c,p(0,0,0),p(.57,h*.65+.26,s*.095),p(1,h,0),p(.53,h*.65+.315,0));
        if(n>17) for(let m=1;m<=6;m++) {
          const f=m*.128, g=h*f+.265*sin(PI*f);
          q(leaves[(i+m)%5],p(f,g,0),p(f+.16,g-.1,s*.157),p(f+.19,g-.11,s*.158),p(f+.05,g+.012,0));
        }
      }
    }
  }
  function plant(x,y,z,r) {
    b.lathe('stone:#dab889',x,z,y,[[r*.71,0],[r,r],[r,r*1.2],[0,r*1.2]],10);
    rod(oak,[x,y+r,z],[x-.048,y+4*r,z],.029,.018);
    tuft(x-.048,y+4*r,z,1.62*r,15); tuft(x,y+2.35*r,z,1.2*r,10);
  }
  tuft(.51,.223,-5.84,.69,22);
  b.lathe(walnut,.51,-5.84,0,[[.115,0],[.142,.238],[0,.26]],9);
  plant(-3.42,0,-.58,.22);
  floor('#4b3822',3.2,-4.74,1.2,1.2,0);
  for(let i=0;i<18;i++) {
    const a=PI*i/9, d=.524/Math.max(Math.abs(sin(a)),Math.abs(cos(a)));
    tuft(3.2+cos(a)*d,.105,-4.74+sin(a)*d,.19,7);
  }
  rod('wood:#62401e',[3.23,0,-4.65],[3.43,2.52,-4.12],.154,.106,9);
  for(let i=0;i<8;i++) {
    const x=2.76+cos(i*4)*.68,y=3.46+.56*sin(i*5),z=-3.63+sin(i*4)*1.79;
    rod('wood:#62401e',[3.43,2.52,-4.12],[x,y,z],.072,.022,6);
    for(let j=0;j<5;j++) {
      const u=Math.min(3.26,x+.54*cos(9*j)),v=z+.55*sin(9*j),h=y+.28*cos(j*4);
      rod('wood:#62401e',[x,y,z],[u,h,v],.026,.018);
      b.lathe(leaves[(j+i)%5],u,v,h,[[.02,-.31],[.395,-.18],[.43,.17],[.01,.36]],5,1.28);
      tuft(u,h,v,.62,9);
      for(let m=0;m<10;m++) {
        const a=m*2.4, l=.31+.23*sin(m*3.71+j), p=(r,t,d)=>[u+r*cos(a)-d*sin(a),h-t,v+1.18*r*sin(a)+d*cos(a)];
        q(leaves[(m+i+j)%5],p(.24,.09,0),p(.42,l*.5,.135),p(.53,l,0),p(.416,l*.56,-.119));
      }
    }
  }

  // Tall stair bay to the left of the glass, lower ceiling over the café.
  const teal='plaster:#28615f', ivory='plaster:#efdcb9', window='glass:#b6cfd1';
  box('tile:#ad9880',0,-.008,-11.17,7.84,.008,7.66);
  box(teal,-3.86,0,-11.17,.12,4.35,7.66);
  box(ivory,3.86,0,-11.17,.12,3,7.66);
  box(walnut,0,0,-14.92,7.6,3,.16);
  box(ivory,-1.7,3,-14.92,4.2,1.35,.16);
  box(ivory,-1.7,4.35,-11.17,4.44,.14,7.66);
  box(ivory,2.22,3,-11.17,3.4,.14,7.66);
  box(ivory,.46,3,-11.17,.12,1.35,7.66);
  box(ivory,-1.7,2.74,-7.41,4.2,1.61,.14);
  box(ivory,2.1,2.74,-7.41,3.4,.26,.14);
  box(walnut,0,2.63,-7.4,7.6,.11,.14);
  for(const [x,w] of [[-3,1.6],[1.55,4.5]]) {
    front(window,x,0,-7.4,w,2.64);
    for(const s of both) box(walnut,x+s*(w/2-.043),0,-7.4,.086,2.66,.13);
    box(iron,x,0,-7.4,w,.095,.105);
  }
  // Face of the round sign: the gold cup contains a dark half-open door.
  const bronze='metal:#a68d44', ink='#72344b', sx=-.22, sy=2.26;
  const pt=(u,v,d=0)=>[sx+u,sy+v,-7.224+d];
  const ring=(r,i,d)=>pt(r*cos(i*PI/18),r*sin(i*PI/18),d);
  rod(bronze,pt(0,0,-.154),pt(0,0),.378,.378,36);
  for(let i=0;i<36;i++) {
    q(bronze,ring(.378,i,0),ring(.378,i+1,0),ring(.359,i+1,0),ring(.359,i,0));
    if(i%2===0) q('glow:#fffefa',pt(0,0),ring(.36,i,0),ring(.36,i+1,0),ring(.36,i+2,0));
  }
  q(bronze,pt(-.1,.07,.004),pt(.1,.07,.004),pt(.054,-.094,.004),pt(-.054,-.094,.004));
  q(ink,pt(-.045,.025,.008),pt(.046,.025,.008),pt(.042,-.092,.008),pt(.023,-.092,.008));
  q(bronze,pt(-.043,.021,.01),pt(.024,.005,.01),pt(.018,-.092,.01),pt(-.034,-.092,.01));
  front(ink,sx+.004,sy-.052,-7.21,.007,.018);
  for(const [x,y,r] of [[-.016,.213,.076],[.051,.15,.043],[.078,.034,.054]]) {
    let a=pt(x,.061,.006);
    for(let i=0;i<=12;i++) {
      const t=i*.46-1.11, rd=r*(1-i*.069), c=pt(x+rd*cos(t),y+rd*sin(t),.006);
      rod(bronze,a,c,.009-i*.0005); a=c;
    }
  }
  sign(sx,sy-.162,-7.21,.551,.128,'','Cafe Dar Bar','transparent',ink);
  sign(sx,sy-.258,-7.21,.364,.095,'','88802576','transparent',ink);

  // Eight stacks of spines recessed just under the white stone nosings.
  const tread='stone:#e2d9ce', landing='plaster:#94a9bb', rise=.182, top=9*rise;
  box(landing,-2.28,0,-12.66,3.04,4.35,.15);
  box(landing,-.759,0,-13.7,.112,4.35,2.28);
  box(iron,-2.9,0,-11.97,1.55,top-.05,1.2);
  box(tread,-2.9,top-.05,-11.95,1.55,.05,1.19);
  for(let i=0;i<8;i++) {
    const z=-9-i*.296, y=i*rise, n=[5,4,5,5,4,4,4,4][i];
    box(iron,-2.9,0,z-.17,1.48,y+.14,.29);
    box(tread,-2.9,y+.14,z-.127,1.507,.042,.335);
    for(let j=0;j<n;j++) {
      const w=1.42/n, x=-3.61+w*(.5+j), cnt=3+(i+j)%3;
      for(let m=0;m<cnt;m++) {
        const h=.137/cnt, u=x+.005*sin(m*4+i), v=y+m*h, k=covers[(i*3+j*5+m*7+i*j)%9];
        front(k,u,v,z-.011,w-.013,h-.004);
        front(m%3?'#8a7970':paper,u,v+h*.45,z-.009,w*.51,.004);
        front(gilt,u+w*.39,v,z-.009,.005,h-.004);
      }
    }
  }
  for(const x of [-3.675,-2.116]) {
    for(let i=0;i<17;i++) {
      const z=-9.008-i*.148;
      rod(iron,[x,.025+Math.floor(i/2)*rise,z],[x,.95+i*rise/2,z],.019);
    }
    rod(iron,[x,.9,-8.93],[x,top+.827,-11.46],.043);
    rod(iron,[x,0,-8.98],[x,top-.07,-11.55],.096);
  }
  for(let i=0;i<=7;i++) {
    const x=-3.668+i*.22;
    rod(iron,[x,top,-12.41],[x,top+.78,-12.41],.018);
  }
  rod(iron,[-3.67,top+.78,-12.41],[-2.1,top+.78,-12.41],.028);
  for(let i=0;i<9;i++) {
    const x=-2.12+i*.28,y=top+i*rise;
    box(tread,x+.14,y-.018,-11.974,.28,rise,1.16);
    rod(iron,[x,y,-11.418],[x,y+.83,-11.418],.019);
    rod(iron,[x+.139,y+.146,-11.418],[x+.139,y+.92,-11.418],.015);
  }
  rod(iron,[-2.12,top+.83,-11.418],[.41,top*2+.83,-11.418],.029);
  rod(iron,[-2.12,top,-11.398],[.41,top*2,-11.398],.098);
  box(iron,.365,top*2-.08,-11.412,.066,.917,.074);
  box(landing,-2.83,2.692,-12.529,1.435,1.205,.122);
  front('wood:#62758a',-2.83,2.75,-12.461,1.345,1.08);
  front(landing,-2.83,2.795,-12.457,1.262,.992);
  for(let i=0;i<5;i++) {
    const x=-3.205+i*.184,y=3.128+.13*sin(i*3.94);
    box(covers[(i+2)%7],x,y,-12.425,.171,.264,.069);
    front(paper,x,y+.139,-12.383,.115,.024);
  }
  plant(-3.29,top,-11.92,.223);
  box('plaster:#d37844',-1.422,0,-12.56,1.434,2.62,.06);
  box('wood:#9c4a31',-1.214,0,-12.484,.939,2.14,.083);
  for (const x of [-1.45,-.98]) {
    box(walnut,x,.072,-12.42,.415,1.99,.052);
    box('wood:#9c4a31',x,.255,-12.38,.307,1.637,.044);
  }
  plant(-1.75,0,-12.14,.224);
  for(const y of [1,1.79]) box(light,-1.856,y,-12.462,.13,.106,.161);
  // Two open cube pendants beside the return flight.
  for (const [x,y,z] of [[-.67,2.214,-10.93],[-.83,2.586,-10.24]]) {
    const p=(u,v,w)=>[x+.078*(u-w),y+.104*v+.04*u,z+.078*(u+w)];
    rod(iron,[x,4.35,z],p(1,1,1),.006);
    for (const i of both) for (const j of both) {
      rod(iron,p(i,j,-1),p(i,j,1),.015);
      rod(iron,p(i,-1,j),p(i,1,j),.015);
      rod(iron,p(-1,i,j),p(1,i,j),.015);
    }
    b.disc(light,x,z,y+.018,.035,.035,.065,7);
  }
  // Gilt frames contain rows of books, stepping up the teal wall.
  for(let f=0;f<4;f++) {
    const z=-8.49-f*1.012,y=1.22+.525*f;
    box(walnut,-3.757,y-.48,z,.087,.96,.764);
    box(gilt,-3.705,y-.45,z,.036,.9,.716);
    box('plaster:#cbc1af',-3.68,y-.42,z,.023,.839,.65);
    for(let i=0;i<8;i++) {
      const u=z+(i%4-1.5)*.148, h=y+(i>3?.07:-.314);
      box(covers[(i+f*2)%9],-3.651,h,u,.041,.219,.129);
      box(paper,-3.626,h+.139,u,.01,.036,.105);
      q(walnut,[-3.628,h,u-.053],[-3.628,h,u-.043],[-3.628,h+.217,u-.043],[-3.628,h+.217,u-.053]);
      q(covers[(i+f+5)%9],[-3.627,h+.025,u-.023],[-3.627,h+.043,u+.049],[-3.627,h+.119,u+.038],[-3.627,h+.093,u-.03]);
    }
    rod(gilt,[-3.79,y-.661,z],[-3.576,y-.661,z],.019);
    for(let i=0;i<10;i++) {
      const p=a=>[-3.754,y-.595+.097*cos(a*PI/5),z+.066*sin(a*PI/5)];
      rod(gilt,p(i),p(i+1),.01);
    }
    b.disc(gilt,-3.576,z,y-.68,.073,.073,.02,8);
    rod('#b31a26',[-3.576,y-.66,z],[-3.576,y-.529,z],.029,.021,7);
  }

  // Dining room: cream dado, mismatched panelled doors laid up the wall.
  const sage='wood:#80916f', duck='fabric:#344954', cocoa='fabric:#433532';
  box(cream,3.77,0,-11.14,.072,1.04,7.32);
  for (const y of [.09,.922,1.011]) box(cream,3.697,y,-11.14,.083,.045,7.32);
  for(let i=0;i<9;i++) box(cream,3.697,.129,-7.566-i*.895,.075,.79,.05);
  for(let i=0;i<5;i++) {
    const z=-9.74-i*.487,k=[sage,'wood:#b78260','wood:#879375',oak,'wood:#859571'][i];
    box(k,3.758,1.055,z,.09,1.94,.476);
    for (const s of both) box(k,3.69,1.059,z+s*.211,.073,1.936,.054);
    for (const h of [1.059,1.662,i%2?2.36:2.22,2.917]) box(k,3.69,h,z,.064,.076,.368);
  }
  for (const [x,z] of [[3.514,-12.394],[1.777,-13.513]]) {
    rod(walnut,[x,.724,z],[x,.938,z],.021);
    b.lathe(light,x,z,.915,[[.048,0],[.095,.197]],6);
    b.lathe(gilt,x,z,1.112,[[.119,0],[.019,.084],[.005,.124]],6);
    for(let i=0;i<6;i++) {
      const p=(y,r)=>[x+r*cos(i*PI/3),y,z+r*sin(i*PI/3)];
      rod(walnut,p(.916,.048),p(1.116,.096),.007);
    }
  }
  rod(walnut,[3.515,.774,-12.39],[3.749,.774,-12.39],.024);
  rod(walnut,[1.777,.774,-13.51],[1.777,.774,-13.844],.024);
  box(sage,3.741,1.074,-13.323,.104,.546,2.033);
  for(const h of [1.099,1.538]) box(sage,3.658,h,-13.323,.071,.063,2.034);
  for (let i=0;i<3;i++) {
    const x=2.22+.575*i;
    front(window,x,0,-10.015,.519,2.196);
    for (const s of both) box(cream,x+.259*s,0,-10.016,.054,2.205,.082);
    for(const y of [0,.982,2.13]) box(cream,x-.001,y,-10.016,.464,.075,.076);
    for(const h of [.22,1.84]) box(gilt,x+.281,h,-9.966,.018,.078,.024);
  }
  for (const s of both) {
    const z=-10.94+s*.22;
    rod(gilt,[3.67,1.851,z],[3.409,1.834,z],.021);
    rod(gilt,[3.409,1.834,z],[3.409,2.025,z],.018);
    b.lathe(light,3.409,z,1.975,[[0,0],[.103,0],[.071,.153],[.01,.153]],10);
  }
  rod(iron,[3.68,1.551,-12.84],[3.385,1.718,-12.84],.018);
  rod(iron,[3.385,1.718,-12.84],[3.061,1.682,-12.84],.018);
  b.lathe('metal:#913431',3.061,-12.84,1.56,[[.114,0],[.088,.082],[.04,.123],[0,.123]],10);
  function pendant(x,z,y,low) {
    rod(iron,[x,z< -13?2.57:3,z],[x,y+.16,z],.006);
    b.disc(iron,x,z,y+.144,.049,.049,.072,9);
    b.lathe(light,x,z,y,[[0,0],[.165,0],low?[.154,.071]:[.077,.166],[.023,.173]],12);
  }
  pendant(.512,-9.97,2.114,false);
  // Coffee bar: lit recess, black shelf standards, case with paired shelves.
  box(walnut,.539,2.14,-14.251,2.481,.86,.877);
  box(walnut,.527,2.578,-13.657,2.45,.421,.318);
  box(light,.547,2.128,-13.847,2.31,.014,.087);
  box(ivory,.532,.789,-14.815,2.445,1.354,.032);
  for(const x of [-.53,.39,1.52]) box(iron,x,.892,-14.637,.04,1.232,.177);
  for(const h of [1.312,1.648,2.061]) box(walnut,.502,h,-14.61,2.301,.04,.329);
  box(walnut,.544,0,-14.067,2.497,.907,.701);
  box(cream,.544,.907,-14.054,2.529,.061,.799);
  box(iron,1.224,.106,-13.703,.941,.784,.074);
  for(const y of [.209,.473]) {
    front('metal:#bfa788',1.224,y,-13.662,.865,.206);
    front(window,1.224,y,-13.639,.871,.239);
  }
  box(iron,-.212,.968,-14.108,.628,.442,.42);
  box('metal:#c7c3bb',-.212,1.216,-13.884,.605,.155,.069);
  for(const x of [-.366,-.072]) {
    b.disc(iron,x,-13.849,1.15,.057,.058,.066,8);
    rod(iron,[x,1.171,-13.85],[x+.07,1.171,-13.712],.014);
  }
  for(let i=0;i<5;i++) {
    b.disc(paper,.28+i*.102,-13.925,.971,.045,.045,.076,8);
    b.disc('stone:#c2976d',.487+i*.158,-14.565,1.687,.06,.062,.141,8);
  }
  for(const x of [-.15,.53,1.21]) pendant(x,-13.562,x===.53?2.06:1.886,true);
  for(const s of both) {
    box(cream,2.648+s*.606,0,-14.421,.065,2.112,.083);
    box(cream,2.648+s*.307,0,-14.43,.052,2.112,.071);
  }
  front('wood:#93795d',2.648,.035,-14.48,1.224,2.045);
  for(const y of [.05,.956,2.04]) box(cream,2.648,y,-14.42,1.217,.069,.074);
  // Plaid chairs and the curved blue lounge backs are different silhouettes.
  function seat(x,z,s,plaid,shade=duck) {
    legs(walnut,x,z,.183,.16,.41,.031,.034);
    box(plaid?cocoa:shade,x,.382,z,.492,.084,.463);
    if(plaid) {
      const p=(u,v,d=0)=>[x+u,.458+v,z+s*(.184+v*.211-d)];
      const strip=(k,u,v,w,h,d)=>{
        for(const z of d===0?[0]:[-d,d]) q(k,p(u,v,z),p(u+w,v,z),p(u+w,v+h,z),p(u,v+h,z));
      };
      strip(cocoa,-.24,0,.48,.465,0);
      for (let i=-2;i<3;i++) {
        const u=.096*i-.021;
        strip('#9b9285',u,0,.042,.465,.003);
        strip('#e5deca',u,0,.012,.465,.005);
        strip('#886f63',-.24,u+.229,.48,.029,.007);
        strip('#d0bfa8',-.24,u+.232,.48,.008,.009);
      }
      for(const i of both) rod(cocoa,p(i*.227,-.03),p(i*.227,.46),.023);
      rod(cocoa,p(-.24,.46),p(.24,.46),.023);
    } else {
      const p=(t,h,r)=>[x+sin(t)*r,h,z+s*(cos(t)*r-.059)];
      for(let j=-4;j<4;j++) {
        const a=j*.34,c=a+.34;
        for(const r of [.225,.294]) q(shade,p(a,.42,r),p(c,.42,r),p(c,.791,r),p(a,.791,r));
        q(shade,p(a,.791,.225),p(a,.791,.294),p(c,.791,.294),p(c,.791,.225));
        rod(shade,p(a,.794,.253),p(c,.794,.253),.033);
      }
    }
  }
  for (const [x,z,i] of [[.24,-9.51,0],[.24,-11.65,1],[2.816,-9.084,2],[2.816,-11.106,3],[2.816,-13.261,4]]) {
    const w=i<2?.852:1.204;
    box(i===1?oak:cream,x,.715,z,w,.049,.786);
    legs(walnut,x,z,w/2-.109,.273,.716,.036,.061);
    for (const s of both) seat(x,z+s*.593,s,i>1&&s>0,i===0&&s>0?'fabric:#6c98a7':duck);
    if (i===0) {
      b.lathe('#b74f3c',x,z,.764,[[0,.003],[.111,.006],[.163,.031],[.176,.031]],16);
      tuft(x,.779,z,.093,7);
    } else if (i!==2) {
      b.disc(paper,x,z,.764,.111,.111,.015,12);
      b.lathe(i===1?'#e89985':paper,x,z,.778,[[.041,0],[.056,.073],[.049,.073]],10);
      b.disc(walnut,x,z,.823,.046,.046,.015,10);
    }
  }
}
