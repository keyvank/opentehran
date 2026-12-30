// Balad 911196 (room), 910168 (bar), 910169 (porch), 910170 (yard mirror), 910151 (mark).
// CafeYab 4--416 (court), 5--368 (reverse view from piano), 6--299 (workspace).
export const venue = {
  name: 'Karbon Cafe', fa: 'کافه کاربن',
  photos: ['https://balad.ir/p/1cVXO18GtfSZeU/gallery', 'https://www.cafeyab.com/guide/cafe-karbon'],
  observed: 'Karbon-Cafe, 13 Jamileh Sheikhi, Iranshahr, Tehran. Balad pin within 4 m; same address, phone and blue book mark on CafeYab. Teal and ivory room, op-art bar, suspended amber bottles and pots, two shapes of pendant, piano, red folding chairs and printer’s cases. Open double doors onto a roofed terrace.',
  estimated: '2022 Balad views. Dimensions, hidden bar fittings, far tables and spacing inferred. Level entrance through a shortened section of the porch; courtyard, steps, upper rooms and adjoining bays not reproduced. Mark placed by the door; mirror and plants moved in from court.',
  width: 5.2, depth: 12.45, entry: 0,
  eye: [-0.16, -4.92, -0.106], aim: [0, -10.3],
  solids: [
    [0,-12.33,2.6,.12], [0,-11.27,2.28,1.08], [0,-9.91,.85,.23],
    [1.99,-9,.29,.73], [1.55,-9,.19,.45], [2.19,-7.72,.09,.55],
    [-1.98,-9.42,.3,.61], [-.755,-7.87,.95,.98], [-.755,-8.99,.25,.18], [-.755,-6.79,.25,.18],
    [-1.46,-5.7,.81,.82], [1.46,-5.77,.25,.82], [1.64,-5.77,.63,.45],
    [.851,-5.77,.211,.21], [-2.04,-3.11,.24,.21],
    ...[-1,1].flatMap(s => [[s*2.44,-6.225,.16,6.225], [s*1.52,-2.61,.76,.1],
      [s*1.05,-2.88,.34,.23], [s*1.55,-3.86,.8,.69], [s*1.48,-1.23,.59,.88], [s*1.94,-2.25,.34,.24]]),
  ],
};

export function draw(b, sign) {
  const box = b.box.bind(b), quad = b.quad.bind(b), sides = [-1,1];
  const line = (c,a,d,r=.012,t=r) => b.rod(c,a,d,r,t,5);
  const disk = (c,x,y,z,r,h,n=10) => b.disc(c,x,z,y,r,r,h,n);
  const side = (c,x,y,z,h,w) => quad(c,[x,y,z-w/2],[x,y,z+w/2],[x,y+h,z+w/2],[x,y+h,z-w/2]);
  const {sin,cos} = Math, iron='metal:#242224', coal='#17161b', teak='wood:#683a27', oak='wood:#b67d4d';
  const ivory='plaster:#f3e7d0', teal='plaster:#194355', frame='metal:#194347', milk='#eee4cc', lit='glow:#ffdf80';
  function foliage(x,y,z,r,h,count) {
    for(let i=0;i<count;i++) {
      const a=i*2.4+x, u=cos(a)*r, v=sin(a)*r, k=h*(.62+.37*sin(i*4.2)), w=.23;
      quad(['#588235','#a1b950','#33603a','#729442'][i%4], [x,y,z],
        [x+.44*u-v*w,y+k*.82,z+.44*v+u*w],[x+u,y+.57*k,z+v],[x+.56*u+v*w,y+k,z+.56*v-u*w]);
    }
  }
  // Long room with a deep recess in the left wall. Floorboards run toward the piano.
  box('concrete:#998574',0,-.16,-6.225,5.2,.154,12.45);
  for(let i=0;i<30;i++) box(['wood:#a98667','wood:#b3906e','wood:#ab8967'][i%3],(i-14.5)*.16,-.006,-7.53,.159,.006,9.84);
  box('tile:#cec7bc',0,-.006,-1.305,5.2,.006,2.61);
  box('plaster:#203b45',0,3.18,-6.318,5.2,.21,12.264);
  box(teal,0,0,-12.33,5.2,3.18,.24);
  for(const s of sides) {
    box(ivory,2.54*s,0,-6.1,.12,3.18,12.2);
    for(const [z,len] of s<0?[[-10.88,2.66],[-2.975,5.95]]:[[-6.105,12.21]]) {
      box(ivory,2.38*s,0,z,.2,1.19,len);
      box(teal,2.38*s,1.19,z,.2,1.99,len);
    }
    box(teak,2.265*s,0,-7.4,.03,.075,9.35);
  }
  box(teal,-2.38,2.61,-7.75,.2,.57,3.6);
  side(ivory,2.276,1.18,-9.2,1.49,5.99);
  // Behind the counter: asymmetric white casement, lit shelves, dark chiller.
  box('tile:#e5ddc9',0,0,-12.17,3.3,2.29,.08);
  box('#6b7964',-.09,.9,-12.119,1.15,1.37,.02);
  for(const x of [-.67,-.09,.49]) box(milk,x,.89,-12.09,.052,1.49,.045);
  for(const y of [.91,2.28]) box(milk,-.09,y,-12.084,1.19,.065,.044);
  for(const x of [-.53,-.22]) box(milk,x,.95,-12.066,.018,1.35,.02);
  for(const y of [1.26,1.84,2.08]) box(milk,.2,y,-12.058,.55,y===1.26?.065:.018,.025);
  box('#e2d9be',.25,0,-11.891,2.95,.89,.45); box('#716b5d',.25,.89,-11.86,3,.04,.5);
  box('glow:#ffe2a4',-1.08,1.16,-12.095,.7,.98,.05);
  box(coal,-1.7,0,-11.8,.66,1.99,.79); box('#243338',-1.7,.18,-11.39,.57,1.61,.03);
  for(const y of [.43,.78,1.12,1.49]) box('#5e6a6e',-1.7,y,-11.366,.53,.012,.02);
  box('glass:#475061',-1.7,.13,-11.34,.575,1.67,.02); side('#d7c5e0',-2.034,1.58,-11.53,.3,.2);
  const bottle = (x,y,z,c) => {
    b.lathe(c,x,z,y,[[.036,0],[.036,.15],[.015,.174],[.015,.233]],6);
    disk('#c8a05b',x,y+.226,z,.019,.018,6); box(milk,x,y+.04,z+.033,.042,.068,.004);
  };
  for(let i=0;i<6;i++) {
    bottle(.66+i*.105,.93,-11.78,'#362423'); bottle(-1.3+i*.099,1.4,-11.955,'#844827');
    disk('#4c4335',.66+i*.111,1.405,-11.96,.05,.134,7);
    if(i%2===0) box('wood:#c58c56',-1.245+i*.1,1.73,-11.961,.133,.216,.11);
  }
  for(const s of sides) for(const y of [1.37,1.7,2.12]) box(milk,1.047*s,y,-11.99,.76,.03,.277);
  for(const s of sides) {
    for(const y of [2.06,2.46]) box(iron,s*2.018,y,-11.18,.46,.032,1.87);
    for(const z of [-11.92,-11.11,-10.28]) box(iron,s*1.81,2.06,z,.022,1.12,.022);
    for(let i=0;i<8;i++) {
      disk('glass:#dee2d4',s*1.961,2.092,-11.64+i*.16,.055,.142,7);
      b.lathe('#babcb4',s*1.961,-11.64+i*.16,2.227,[[.056,0],[.056,.009]],7);
    }
  }
  line('#c4c0ad',[-.27,.93,-11.63],[-.27,1.31,-11.63],.022);
  line('#c4c0ad',[-.27,1.31,-11.63],[-.11,1.34,-11.54],.02);
  line('#c4c0ad',[-.11,1.34,-11.54],[-.11,1.26,-11.54],.02);
  // Seventeen lozenges across: alternate ivory and black centres in nested striped diamonds.
  box(teak,0,0,-10.596,2.436,1.027,.61);
  box('#92857a',0,.106,-10.29,2.418,.852,.005);
  for(let j=0;j<11;j++) for(let i=-8;i<=8-j%2;i++) {
    const x=(i+.5*(j%2))*.142,y=.177+j*.071;
    ['#514b4c','#d2c8b7','#565152','#aba193','#514b4c','#cdbfa9',j%2?'#211d21':'#f9f1dd'].forEach((c,k)=>{
      const r=.069-.007*k,z=-10.286+k*.001;
      quad(c,[x-r,y,z],[x,y-r,z],[x+r,y,z],[x,y+r,z]);
    });
  }
  box('#392925',0,.958,-10.325,2.45,.067,.107); box(oak,0,1.023,-10.508,2.59,.066,.74);
  for(const x of [-.617,0,.617]) {
    box(teak,x,.709,-9.913,.352,.039,.293); box(oak,x,.748,-9.913,.355,.013,.295);
    for(const s of sides) {
      for(const q of sides) line(iron,[x+s*.2,0,-9.913+q*.17],[x+s*.117,.71,-9.913+q*.093],.011);
      line(iron,[x-.184,.226,-9.913+s*.146],[x+.184,.226,-9.913+s*.146]);
    }
  }
  for(let i=0;i<8;i++) {
    const x=-1.145+.103*i;
    b.lathe('glass:#e2ede6',x,-10.32,1.09,[[.046,0],[.034,.095],[0,.095]],7);
    line('#dbe3da',[x+.024,1.09,-10.283],[x+.017,1.183,-10.292],.003);
    disk(milk,x,1.185,-10.32,.031,.004,7);
  }
  box('concrete:#a69f8f',1.437,0,-10.695,.437,.923,.71); box(coal,1.451,.923,-10.684,.46,.042,.75);
  box('metal:#8d9c9b',1.4,.965,-10.885,.437,.415,.37); box(iron,1.4,1.055,-10.684,.377,.201,.058);
  b.lathe('#d0d5cc',1.509,-10.479,.965,[[.108,0],[.071,.201],[.058,.245]],9);
  b.lathe(iron,1.509,-10.479,1.203,[[.05,0],[.092,.078],[.09,.151],[0,.151]],9);
  disk(milk,.937,1.09,-10.438,.087,.148); foliage(.937,1.221,-10.438,.167,.235,17);
  // Black metal cage: a dozen amber swing-tops below the line of small plants.
  for(const y of [1.916,2.326,2.548]) {
    box(iron,0,y,-10.43,2.426,.036,.424);
    box('glow:#ffedb9',0,y+.004,-10.211,2.35,.013,.014);
  }
  for(const x of [-1.2,-.6,0,.6,1.2]) for(const z of [-10.218,-10.64]) box(iron,x,1.916,z,.026,1.264,.026);
  for(let i=0;i<12;i++){
    const x=(i-5.5)*.196;
    b.lathe(['#603018','#82481a','#a4580f','#4e291a'][i%4],x,-10.37,1.952,[[.071,0],[.071,.194],[.029,.232],[.029,.298]],9);
    disk('#deb566',x,2.24,-10.37,.035,.025,7);
    line('#f0d788',[x-.044,2.026,-10.312],[x-.044,2.152,-10.312],.004);
    line('#c4bcb4',[x-.04,2.165,-10.336],[x-.03,2.25,-10.342],.004);
  }
  for(let i=0;i<16;i++){
    const x=(i-7.5)*.147;
    disk(i%4===0?milk:'#4e4b40',x,2.362,-10.347,.065,.112,8);
    foliage(x,2.465,-10.347,.122,.235,9);
  }
  for(const x of [-.9,-.3,.3,.9]) {
    line(iron,[x,1.815,-10.12],[x,3.18,-10.12],.005);
    b.lathe(iron,x,-10.12,1.592,[[.098,0],[.065,.149],[.022,.18],[.022,.23],[0,.23]],12);
    b.lathe(lit,x,-10.12,1.585,[[0,.003],[.094,0],[.094,.019]],12);
  }
  for(const s of sides) for(const z of [-4.25,-7.55,-9.41]) {
    line(iron,[s*2.28,2.94,z],[s*.95,2.94,z],.016);
    line(iron,[s*.95,2.546,z],[s*.95,3.18,z],.009);
    b.lathe(coal,s*.95,z,2.31,[[.204,0],[.193,.089],[.144,.156],[.064,.205],[.064,.257],[0,.257]],14);
    b.lathe(lit,s*.95,z,2.308,[[.202,0],[.199,.015],[0,.019]],14);
  }

  // Communal table: crossed tubular legs, rounded folding backs, loose red seat pads.
  box('wood:#987354',-.755,.717,-7.87,.96,.052,1.88);
  for(const s of sides) for(const q of sides) box(iron,-.755+s*.383,0,-7.87+q*.82,.047,.717,.047);
  function chair(x,z,dx,dz,fold=false) {
    const p=(u,v,h)=>[x+dx*v-dz*u,h,z+dz*v+dx*u], c=fold?iron:teak;
    for(const s of sides) {
      for(const q of sides) line(c,p(s*.17,q*.193,0),p(s*.156,(fold?-q:q)*.141,.435),fold?.012:.018);
      line(c,p(s*.158,.135,.398),p(s*.188,.241,.861),fold?.013:.018);
    }
    if(fold) {
      box(coal,x,.392,z,.385,.034,.385);
      const pad=(i,h)=>p(.204*Math.tanh(2.5*sin(i*.7854)),.204*Math.tanh(2.5*cos(i*.7854)),h);
      for(let i=0;i<8;i++) {
        quad('fabric:#9b2421',pad(i,.423),pad(i+1,.423),pad(i+1,.471),pad(i,.471));
        quad('fabric:#b62d24',pad(i,.471),pad(i+1,.471),p(0,0,.49),p(0,0,.49));
      }
      for(const [h,v] of [[.145,.077],[.688,.201]]) line(c,p(-.167,v,h),p(.167,v,h),.011);
      for(const s of sides) {
        quad(c,p(0,.239,.687),p(s*.19,.199,.691),p(s*.189,.24,.855),p(0,.285,.868));
        line(c,p(s*.189,.24,.855),p(0,.285,.868),.014);
      }
    } else {
      disk(teak,x,.42,z,.219,.039,12);
      b.lathe(teak,x,z,.21,[[.177,0],[.177,.018]],10);
      for(const u of [-.102,-.034,.034,.102]) line(c,p(u,.16,.454),p(u,.245,.82),.011);
      for(const s of sides) {
        quad(c,p(0,.255,.788),p(s*.202,.216,.802),p(s*.212,.22,.899),p(0,.26,.869));
        line(c,p(0,.26,.867),p(s*.205,.221,.895),.016);
      }
    }
  }
  for(const s of sides) {
    for(const z of [-8.52,-7.87,-7.22]) chair(-.755+s*.675,z,s,0,true);
    chair(-.755,-7.87+s*1.1,0,s,true);
    for(const [x,z,r] of [[s*1.46,s<0?-5.7:-5.77,.476],[s*1.53,-3.86,.367]]) {
      if(s>0 && r>.4) box(teak,x,.717,z,.9,.052,.9);
      else disk(teak,x,.717,z,r,.052,20);
      b.lathe(teak,x,z,0,[[.262,0],[.193,.05],[.059,.092],[.084,.165],[.05,.435],[.084,.58],[.056,.717]],9);
      for(const q of sides) {
        chair(x,z+q*(r+.09),0,q);
        if(r>.4 || q===-s) chair(x+q*(r+.09),z,q,0);
      }
      b.lathe('#79281b',x,z,.769,[[.042,0],[.036,.123],[.015,.169],[.015,.21]],7);
      line('#637030',[x,.974,z],[x+.024,1.04,z],.005); b.ball('#e8b350',x+.024,1.04,z,.037,.026,.037,5);
    }
  }
  for(const z of [-8.43,-7.62]) {
    disk('#928766',-.755,.769,z,.085,.096); foliage(-.755,.858,z,.149,.174,13);
  }
  // Printer’s cases and book spines in the lit niche; brass standard lamp in the corner.
  box(teak,-2.316,.11,-7.77,.32,.322,3.04);
  for(let i=0;i<16;i++) side(['#dfa751','#c65941',milk,'#71867b'][i%4],-2.169,.432,-7.1+i*.039,.221+.04*sin(i),.036);
  for(const z of [-7.19,-8.314]) {
    box('wood:#532a17',-2.431,.79,z,.084,1.462,1.082);
    for(let i=0;i<=16;i++) box(oak,-2.362,.79+i*.09,z,.056,.011,1.082);
    for(let i=0;i<=12;i++) box(teak,-2.369,.79,z+(i-6)*.089,.053,1.461,.01);
  }
  for(const z of [-8.85,-6.58]) { disk('#a5715a',-2.279,.432,z,.103,.155); foliage(-2.279,.58,z,.197,.409,12); }
  b.lathe('metal:#c39654',-2.02,-3.1,0,[[.181,0],[.093,.055],[.021,.096],[.021,1.01],[.084,1.14],[.054,1.22],[.018,1.25],[.018,1.42]],11);
  b.lathe('glow:#f7b466',-2.02,-3.1,1.317,[[.241,0],[.143,.311],[0,.311]],20);
  for(let i=0;i<20;i++) {
    const u=cos(i*.314),v=sin(i*.314);
    line(oak,[-2.02+.241*u,1.317,-3.1+.241*v],[-2.02+.143*u,1.626,-3.1+.143*v],.003);
  }
  disk('#65443a',-1.947,0,-9.484,.181,.254);
  for(let i=0;i<6;i++) {
    const x=-1.945+.232*sin(i*3.8), z=-9.486+.32*cos(i*3.8), h=.62+i*.115;
    line('#63403f',[-1.95,.244,-9.484],[x,h,z],.018,.008);
    foliage(x,h,z,.19,.232,5);
  }
  line('glow:#e88cff',[-2.243,.046,-9.736],[-2.243,1.25,-9.736],.016);

  // Digital piano against the ivory wall. Low notes toward the bar.
  box(coal,2.017,.61,-9,.455,.12,1.43); box(iron,2.137,.73,-9,.212,.048,1.43);
  box(coal,2.199,.213,-9,.057,.434,1.358);
  for(const s of sides) box(coal,2.043,0,-9+s*.693,.389,.728,.043);
  for(let i=0;i<52;i++) {
    const z=-9.612+i*.024;
    box(milk,1.91,.73,z,.227,.017,.023);
    if(i<51 && ![1,4].includes(i%7)) box(coal,1.955,.747,z+.012,.145,.022,.013);
  }
  quad(iron,[2.101,.75,-9.26],[2.101,.75,-8.74],[2.215,1.018,-8.74],[2.215,1.018,-9.26]);
  box('fabric:#221b1d',1.551,.387,-9,.346,.094,.712);
  for(const s of sides) for(const q of sides) box(iron,1.551+s*.14,0,-9+q*.325,.037,.392,.037);
  for(let i=0;i<15;i++) box(milk,2.18,.071,-8.2+i*.069,.137,.503,.046);
  for(const y of [.137,.5]) line(milk,[2.184,y,-8.25],[2.184,y,-7.19],.029);
  for(const [s,z,y] of [[1,-8.39,1.78],[-1,-3.76,1.73]]) {
    box(teak,2.248*s,y,z,.058,.547,.432); side(milk,2.215*s,y+.024,z,.497,.381);
    for(let i=0;i<14;i++) side(i%3?teak:'#857661',2.213*s,y+.053,z-.161+i*.025,.231+.175*cos(i*1.7),.018);
  }
  box(iron,1.24,2.77,-11.828,.718,.365,.494);
  for(let i=0;i<18;i++) box('#686863',.916+i*.038,2.788,-11.574,.012,.234,.017);
  line(iron,[2.203,2.715,-11.862],[2.203,2.715,-6.235],.014);
  line('#c4bcb4',[2.211,2.716,-10.217],[2.211,1.29,-10.35],.007);
  for(const z of [-9.92,-10.057]) box(iron,0,3.027,z,2.24,.088,.1);
  for(const x of [-1.035,1.035]) for(const z of [-9.92,-10.057]) box(coal,x,3.107,z,.028,.073,.028);

  // Open steel French doors, ivory voile, gathered short curtain across the head.
  box(teal,0,2.331,-2.61,4.56,.849,.182);
  for(const s of sides) {
    box(ivory,1.885*s,0,-2.61,.79,1.19,.182); box(teal,1.885*s,1.19,-2.61,.79,1.141,.182);
    box(frame,s*1.464,0,-2.602,.052,2.334,.094);
    box(frame,s*.769,0,-2.602,.053,2.334,.094);
    box('glass:#cadadc',s*1.112,.124,-2.601,.65,2.129,.026);
    box(frame,s*1.112,0,-2.601,.65,.131,.088);
    // Two open leaves, angled inward against the sidelights.
    const door=(u,h)=>[s*(.765+.607*u),h,-2.637-.424*u];
    for(const u of [0,1]) line(frame,door(u,0),door(u,2.286),.033);
    for(const [c,lo,hi] of [[frame,.012,.189],['glass:#b2d8d6',.189,2.213],[frame,2.213,2.266]])
      quad(c,door(0,lo),door(1,lo),door(1,hi),door(0,hi));
    line(iron,door(1,.968),door(.824,.968),.018);
    for(let i=0;i<10;i++) {
      const x=s*(1.498-i*.031), z=-2.73+.051*(i%2);
      quad('fabric:#f6ecd9',[x,.025,z],[x-s*.031,.025,-5.41-z],[x-s*.031,2.354,-5.41-z],[x,2.354,z]);
    }
  }
  box(frame,0,2.262,-2.6,2.929,.069,.089);
  box(milk,0,2.761,-2.749,3.144,.052,.11);
  for(let i=0;i<54;i++) {
    const x=(i-27)*.057, z=-2.8+.052*(i%2);
    quad('fabric:#fcf2db',[x,2.312+.012*sin(i),z],[x+.057,2.312+.012*sin(i+1),-5.548-z],
      [x+.057,2.762,-5.548-z],[x,2.762,z]);
  }
  box('#bed0d1',-1.889,1.524,-2.503,.69,.293,.029);
  box('#084b98',-2.117,1.587,-2.482,.143,.179,.01); box('#bed0d1',-2.099,1.723,-2.474,.111,.011,.008);
  sign(-1.792,1.667,-2.483,.464,.237,'کافه کاربُن','Karbon-Cafe','transparent','#084b98',0);

  // Terrazzo veranda. Pressed chair backs have a punched grip and splayed feet.
  for(const s of sides) {
    const x=1.48*s;
    box(iron,x,.713,-1.23,.861,.035,.758);
    for(const q of sides) {
      for(const r of sides) line(iron,[x+r*.395,0,-1.23+q*.339],[x+r*.343,.713,-1.23+q*.297],.019,.032);
      const c=s<0&&q<0?'metal:#db5b29':iron, z=-1.23+q*.555;
      box(c,x,.405,z,.404,.031,.391);
      for(const r of sides) {
        for(const t of sides) line(c,[x+r*.205,0,z+t*.197],[x+r*.163,.422,z+t*.148],.011,.023);
        line(c,[x+r*.187,.422,z+q*.131],[x+r*.117,.807,z+q*.265],.014);
        line(c,[x+r*.209,.582,z-q*.091],[x+r*.127,.615,z+q*.212],.013);
        line(c,[x+r*.209,.582,z-q*.091],[x+r*.187,.429,z-q*.096],.012);
        box(c,x+r*.084,.769,z+q*.26,.057,.086,.02);
      }
      box(c,x,.723,z+q*.25,.229,.062,.025); box(c,x,.829,z+q*.265,.215,.039,.025);
      const u=s*(1.907+q*.194), v=-2.227;
      b.lathe(q>0?'#ab4550':'#287449',u,v,0,[[.104,0],[.145,.2],[.16,.22],[.16,.251],[0,.251]],10);
      for(let j=0;j<12;j++){
        const a=j*2.4, dx=.153*cos(a), dz=.153*sin(a), h=.748+.17*sin(j*4);
        quad(j%2?'#4b702d':'#759143',[u,.222,v],[u+dx*.5-dz*.156,h,v+dz*.5+dx*.156],
          [u+1.53*dx,h-.126,v+1.53*dz],[u+dx*.5+dz*.156,h,v+dz*.5-dx*.156]);
      }
    }
  }
  // Clipped round mirror and six-sided coach lamp from the courtyard wall.
  side('plaster:#49474a',-2.276,0,-.55,3.18,1.087);
  for(let i=0;i<24;i++) {
    const rim=a=>[-2.26,1.346+.292*sin(a),-.513+.292*cos(a)];
    quad('metal:#aeccc5',rim(i*.2618),rim((i+1)*.2618),[-2.26,1.346,-.513],[-2.26,1.346,-.513]);
  }
  for(const s of sides) box('#90958b',-2.25,1.324,-.513+s*.29,.037,.044,.035);
  box('#90958b',-2.25,1.031,-.513,.037,.044,.035);
  for(const s of sides) {
    const x=s*2.109,z=s<0?-.513:-1.679,y=s<0?1.792:2.472;
    box(iron,s*2.188,y,z,.191,.051,.056);
    b.lathe(iron,x,z,y,[[0,-.048],[.094,.05],[.129,.337],[.149,.345],[.07,.411],[0,.49]],6);
    b.lathe('glow:#fbe2ad',x,z,y,[[.093,.064],[.132,.329]],6);
    for(let i=0;i<6;i++) {
      const u=cos(i*1.0472),v=sin(i*1.0472);
      line(iron,[x+.096*u,y+.044,z+.096*v],[x+.131*u,y+.344,z+.131*v],.009);
    }
  }
  // Crop at the planted balcony rail over the porch.
  box(ivory,0,3.18,-.093,5.2,.362,.186);
  for(const y of [3.598,4.097]) box(iron,0,y,-.089,5.195,.021,.029);
  for(let i=-20;i<=20;i++) {
    const x=i*.124;
    line(iron,[x,3.539,-.089],[x,4.114,-.089],.009);
    if(i<11) foliage(x,3.59,-.103,.098,.318+.103*sin(i),10);
  }
}
