// Somayeh, just east of the Azadi Hotel. CafeYab item-5851b81ad54f9.jpg.
export const venue = {
  name: 'Sebil Cafe', fa: 'کافه سبیل',
  photos: ['https://www.cafeyab.com/guide/sibil-cafe'],
  observed: 'CafeYab lists کافه سیبیل at 132 Somayeh beside Azadi Hotel. The hotel is 10 m west of i55, and the cafe phone matches Balad PddU8Vp3XEdj4J. The photo shows a deep black split-stone opening, lantern, hanging greenery, postered glazing, green cooler and projecting calligraphic lightbox with overhanging moustache.',
  estimated: 'Historical frontage. Directory pins lie farther east, near another سیبیل point; the hotel and street address favor i55. Dimensions from perspective. Lower facade cropped; door shown open and blade assumed double-sided. A short landing stands in for the unseen access to the upstairs cafe.',
  width: 4, depth: 3.6, entry: .77,
  eye: [2.93, 3.22, .17], aim: [.12, 0],
  solids: [[0,-3.52,2,.08], [-1.91,-2.225,.09,1.215], [1.91,-2.225,.09,1.215],
    [-1.7,-.505,.30,.505], [1.68,-.52,.32,.52], [-.68,-1,.8,.06],
    [.10,-1.62,.08,.635], [-1.23,-.36,.21,.33]],
};

const iron = 'metal:#1b1b20', trim = 'metal:#343338', dark = '#111015';

// Each course breaks into individual wedges with a chipped upper lip and a dark undercut.
function ledges(b) {
  const slate = ['stone:#24252c','stone:#303136','stone:#1c1e23','stone:#272930','stone:#36363c'];
  let seed = 132;
  const chip = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
  function run(l, r, base, top, side = 0) {
    const p = (u,y,d) => side ? [side*(1.48-d),y,u] : [u,y,d-.09];
    for (let x=l; x<r-.001;) {
      let end = x + .135 + chip()*.375;
      if (end > r-.07) end = r;
      const u=end-.002, d=.025+chip()*.036, h=top-base, key=slate[Math.floor(chip()*5)];
      const a=p(x,base,0), f=p(u,base,0), g=p(x,top,0), k=p(u,top,0);
      const edge = (v,level) => p(v,base+h*level,d+.013*chip());
      const A=edge(x,.04+chip()*.21), B=edge(u,.04+chip()*.21);
      const C=edge(u,.68+chip()*.29), D=edge(x,.68+chip()*.29);
      const lip=chip()<.5?'stone:#484a50':'stone:#383a42';
      if (end-x>.25) {
        const m=x+(end-x)*(.22+.55*chip()), lift=d+.019*chip();
        const lo=p(m,base+h*chip()*.35,lift), hi=p(m,top-h*chip()*.42,lift+.005);
        const under=p(m,base,0), over=p(m,top,0);
        b.quad(key,A,lo,hi,D); b.quad(key,lo,B,C,hi);
        b.quad(lip,D,hi,over,g); b.quad(lip,hi,C,k,over);
        b.quad(dark,a,under,lo,A); b.quad(dark,under,f,B,lo);
      } else {
        b.quad(key,A,B,C,D); b.quad(lip,D,C,k,g); b.quad(dark,a,f,B,A);
      }
      b.quad(key,a,A,D,g);
      b.quad(key,B,f,k,C);
      x=end;
    }
  }
  for (const [bottom,height,count] of [[0,2.6,54],[2.6,1.62,34]]) {
    let y=bottom;
    for (let i=1;i<=count;i++) {
      const top=bottom+height*i/count+(i===count?0:.018*(chip()-.5));
      if (bottom) run(-2,2,y,top);
      else for (const s of [-1,1]) {
        run(1.71*s-.29,1.71*s+.29,y,top);
        run(-1.01,-.042,y,top,s);
      }
      y=top;
    }
  }
}

// Two-sided blade. Paired edges of broad pen strokes on a 360 by 500 design grid.
// The joins, diamond dots and the long returning stroke below سیبیل are geometry.
function blade(b) {
  const ink='#0f0e14', x=.735, z=.59;
  b.box(iron,x,2.64,-.006,.095,.99,.14);
  for (const y of [2.78,3.54]) b.box(trim,x,y,.16,.055,.05,.27);
  b.box(trim,x,2.668,z,.135,1,.688);
  b.box('glow:#fff7e2',x,2.68,z,.14,.976,.666);
  for (const s of [-1,1]) {
    const pen = (u,v) => [x+s*.074,3.656-.001952*v,z-s*(u-375)*.00185];
    function stroke(...rows) {
      let a,c;
      const smooth=rows.flatMap((r,i)=>i===0 || i===rows.length-1 ? [r] :
        [-1,1].map(j=>r.map((v,k)=>v*.77+rows[i+j][k]*.23)));
      for (const [u,v,w,h] of smooth) {
        const l=pen(u,v),r=pen(w,h);
        if (a) b.quad(ink,a,c,r,l);
        a=l; c=r;
      }
    }
    stroke([263,145,282,136],[256,126,275,116],[258,111,276,104],[271,100,282,100],
      [297,87,291,111],[307,97,301,126],[313,112,315,135],[325,119,330,133],
      [344,119,348,125],[352,106,364,112],[348,94,368,97],[331,81,352,76],
      [325,84,330,72],[326,98,315,81],[338,108,310,101],[325,117,315,110]);
    stroke([408,45,424,54],[390,62,404,72],[377,83,388,96],[370,103,385,114],
      [377,126,389,130],[390,137,401,133],[418,140,423,128],[445,135,440,118],
      [459,123,451,105],[468,105,451,97],[460,91,440,93],[440,83,425,100],
      [418,86,418,107],[402,100,417,115]);
    stroke([399,91,403,91],[427,69,431,75],[452,55,456,67],[479,48,479,65],
      [503,51,496,70],[525,65,508,83]);
    stroke([307,344,334,336],[307,376,329,371],[298,402,323,397],[277,428,300,423],
      [260,440,275,440],[248,438,252,449],[240,429,225,446],[240,407,209,429],
      [249,406,216,412],[270,415,242,398],[299,426,275,400],[342,436,325,415],
      [391,440,380,428],[433,437,428,431],[465,430,460,426],[489,416,487,415]);
    stroke([315,405,325,382],[337,402,334,394],[349,395,344,393],[353,407,352,381],
      [365,413,377,373],[384,408,372,392],[394,402,381,401],[401,409,397,382],
      [414,411,420,373],[431,406,416,393],[457,398,424,399],[496,388,464,386],
      [518,391,503,372],[539,382,522,372]);
    for (const [u,v,r] of [[337,48,20],[303,459,17],[333,459,17],[379,459,17]])
      b.quad(ink,pen(u-r,v),pen(u,v-r),pen(u+r,v),pen(u,v+r));

    // Solid swept tips pass beyond both edges of the lightbox.
    let last;
    for (const [u,t,h] of [[4,224,237],[8,211,252],[16,201,267],[32,190,284],[52,182,302],
      [74,179,317],[94,183,328],[111,195,337],[126,214,343],[142,248,347],[162,276,350],
      [185,298,351],[210,313,350],[236,321,346],[265,321,337],[292,314,324],[314,302,304]]) {
      const thickness=.077-.066*Math.max(0,(u-174)/140);
      const p=(a,v)=>[x+a*thickness,3.656-v*.001952,z+s*u*.00185];
      const ring=[p(-1,t),p(1,t),p(1,h),p(-1,h)];
      if (last) for (let j=0;j<4;j++) b.quad(j%2?ink:iron,last[j],ring[j],ring[(j+1)%4],last[(j+1)%4]);
      if (u===4 || u===314) b.quad(iron,...ring);
      last=ring;
    }
  }
}

function basket(b,x,y,z,r,drop) {
  const hook=[x,y+drop,z];
  b.rod(iron,[-1.475,y+drop+.02,z],hook,.011);
  b.lathe('metal:#797768',x,z,y,[[.001,0],[r*.67,0],[r,.12],[r*1.1,.13],[r*1.1,.145],[r,.145]],12);
  b.disc('#342820',x,z,y+.124,r,r,.01,12);
  for (let i=0;i<3;i++) {
    const a=2.094*i;
    b.rod('#c3bdb3',hook,[x+r*Math.cos(a),y+.14,z+r*Math.sin(a)],.004,.003,4);
  }
  const greens=['#516e32','#324620','#769142','#698738','#375d35'];
  for (let i=0;i<34;i++) {
    const a=i*2.4, length=r*(.86+1.03*((i*13)%31)/31);
    const p=(t,w,lift=0)=>[x+length*t*Math.cos(a)-w*Math.sin(a),
      y+.14+.091*Math.sin(t*3.1)+lift-t*t*(.032+.094*Math.sin(i*1.75)),
      z+length*t*Math.sin(a)+w*Math.cos(a)];
    for (let j=0;j<4;j++) {
      const t=j/4, v=t+.25;
      b.rod('#496229',p(t,0),p(v,0),.003,.002,4);
      for (const s of [-1,1]) {
        const w=s*(.038+.013*Math.cos(i+j));
        b.quad(greens[(i+j+s+1)%5],p(t,0),p(t+.06,w,.012),p(v,w*1.32,-.022),p(v-.04,w*.37));
      }
    }
  }
}

export function draw(b, sign) {
  const box=(...args)=>b.box(...args), frame='wood:#32232a', glass='glass:#394350';
  const cable=(key,r,...path)=>path.slice(1).forEach((p,i)=>b.rod(key,path[i],p,r,r,5));
  box('stone:#706965',0,-.12,-1.8,4,.12,3.6);
  box('plaster:#382129',0,0,-3.52,4,2.6,.16);
  for (const s of [-1,1]) {
    box('plaster:#2f2527',s*1.91,0,-2.225,.18,2.6,2.43);
    box(dark,s*1.74,0,-.55,.52,2.6,.92);
    box(frame,s*1.81,0,-2.23,.03,.105,2.42);
  }
  box(dark,0,2.6,-1.845,4,1.62,3.51);
  box('plaster:#302529',0,2.54,-2.235,3.64,.06,2.41);
  box(iron,0,2.556,-.09,2.88,.044,.154);
  ledges(b);
  for (let i=0;i<4;i++) box(i%2?trim:iron,-1.54+i*.035,0,-.027,.028,2.6,.047);
  box('metal:#71685f',0,.001,-1,2.84,.016,.105);

  // Deep return, one broad fixed light, and the transom over the right door.
  box(frame,-1.26,0,-1,.44,2.56,.09);
  for (const [x,w] of [[-1.04,.063],[.06,.083],[1.405,.089]]) box(frame,x,0,-1,w,2.57,.087);
  for (const y of [.018,2.51]) box(frame,0,y,-.985,2.86,.065,.084);
  box(frame,.72,2.215,-.999,1.32,.076,.09);
  for (const x of [-.999,.011]) box(iron,x,.08,-.977,.016,2.44,.038);
  box(glass,-.496,.07,-1,1.026,2.45,.009);
  box(glass,.73,2.29,-1,1.28,.22,.009);
  b.disc(iron,.36,-1.24,2.504,.078,.078,.036,10);
  b.lathe('glow:#ffb875',.36,-1.24,2.488,[[.001,0],[.039,.006],[.05,.018]],10);
  for (const z of [-1.048,-2.197]) box(frame,.076,.024,z,.064,2.155,.075);
  for (const y of [.023,2.103]) box(frame,.076,y,-1.623,.063,.071,1.084);
  box(glass,.076,.09,-1.622,.01,2.02,1.077);
  for (const y of [.84,1.2]) box(trim,.128,y,-2.14,.062,.024,.024);
  b.rod(trim,[.16,.795,-2.14],[.16,1.27,-2.14],.016);
  box('#c9d2cd',.084,1.35,-1.627,.004,.764,.62);
  box('#cf832c',.088,1.395,-1.426,.005,.137,.161);
  box('#efeee0',.089,1.26,-1.198,.005,.172,.12);
  for (const y of [1.441,1.479,1.507]) box('#955820',.092,y,-1.426,.002,.009,.136);
  b.quad('#d6ac3b',[.093,1.288,-1.151],[.093,1.288,-1.245],[.093,1.374,-1.201],[.093,1.374,-1.195]);
  cable(iron,.011,[.098,1.303,-1.18],[.098,1.34,-1.21]);

  // Split ochre / oxide-red print and pinned pale diamond, behind the glass.
  box('#c78d57',-.59,1.758,-1.022,.42,.67,.011);
  box('#ac4939',-.191,1.758,-1.022,.38,.67,.011);
  for (const y of [1.81,1.836,2.34,2.367,2.392]) box('#ad7544',-.585,y,-1.014,.334,.005,.002);
  b.quad('#b57744',[-.7,1.949,-1.015],[-.49,1.975,-1.015],[-.505,2.234,-1.015],[-.685,2.198,-1.015]);
  const print=(key,...v)=>b.quad(key,...v.map(([x,y])=>[x,y,-1.012]));
  print('#ebded3',[-.74,2.092],[-.62,2.209],[-.481,2.108],[-.652,1.953]);
  print('#331d20',[-.169,2.25],[-.139,2.282],[-.098,1.869],[-.158,1.846]);
  print('#362025',[-.374,2.033],[-.23,2.033],[-.298,1.92],[-.376,1.904]);
  cable('#452523',.007,[-.232,2.02,-1.012],[-.223,2.106,-1.012],[-.2,2.128,-1.012],[-.143,2.10,-1.012]);
  basket(b,-1.208,1.535,-.313,.113,.51);
  basket(b,-1.257,1.037,-.258,.1,.475);

  // Lantern: faceted amber panes held by six black ribs.
  const lx=1.69, lz=.115;
  box(iron,lx,2.57,.025,.06,.044,.18);
  b.lathe('glow:#e8bc78',lx,lz,2.485,[[.048,0],[.083,.177]],6);
  for (let i=0;i<6;i++) {
    const p=(r,y)=>[lx+r*Math.cos(i*Math.PI/3),y,lz+r*Math.sin(i*Math.PI/3)];
    b.rod(iron,p(.05,2.48),p(.084,2.664),.009,.01,5);
  }
  b.lathe(iron,lx,lz,2.438,[[.001,0],[.061,.033],[.061,.05],[.001,.05]],6);
  b.lathe(trim,lx,lz,2.656,[[.001,0],[.114,0],[.115,.012],[.057,.042],[.021,.096],[.001,.114]],6);

  // Louvered green and white cooler, angle irons, feed and loose service loops.
  for (const x of [-.79,-.116]) {
    box(trim,x,3.23,.297,.044,.044,.74);
    cable(trim,.017,[x,2.989,-.045],[x,3.238,.495]);
  }
  box('metal:#80ac92',-.454,3.274,.336,.733,.944,.681);
  box('metal:#d3d9cd',-.454,3.35,.677,.678,.825,.015);
  box('metal:#c3d1c6',-.085,3.35,.34,.014,.825,.572);
  for (const side of [false,true]) for (let j=0;j<4;j++) {
    const u=(side ? .066 : -.786)+j*(side ? .139 : .168), w=side ? .119 : .144;
    const p=(v,y,d)=>side?[-.075+d,y,v]:[v,y,.687+d];
    for (let k=0;k<34;k++) {
      const y=3.418+.021*k;
      b.quad('metal:#6e7c77',p(u,y,0),p(u+w,y,0),p(u+w,y+.013,.006),p(u,y+.013,.006));
    }
  }
  for (const x of [-.737,-.163]) box(trim,x,3.366,.685,.04,.013,.012);
  for (const x of [-.805,-.1]) b.rod('metal:#8bbca1',[x,3.308,.675],[x,4.212,.675],.022);
  box(trim,-1.813,2.305,-.013,.245,.324,.083);
  box('metal:#4b4d50',-1.813,2.324,.036,.217,.29,.02);
  b.quad('#e0b451',[-1.857,2.43,.048],[-1.769,2.43,.048],[-1.81,2.51,.048],[-1.816,2.51,.048]);
  cable(iron,.004,[-1.811,2.481,.053],[-1.822,2.46,.053],[-1.805,2.46,.053],[-1.814,2.439,.053]);
  box(trim,-1.806,0,-.02,.04,2.31,.04);
  cable(iron,.009,[-1.86,2.63,0],[-1.94,2.788,.09],[-1.952,3.11,.117],[-1.915,3.271,.131],
    [-1.881,3.317,.14],[-1.844,3.323,.15],[-1.806,3.265,.151],[-1.722,2.85,.115],
    [-1.683,2.784,.11],[-1.653,2.755,.106],[-1.587,2.808,.098],[-1.47,3.19,.06],[-.76,3.36,.062]);
  cable(trim,.017,[-1.61,3.23,.02],[-.83,3.36,.028],[.67,3.366,.05],[1.98,3.366,.038]);
  cable('metal:#777577',.005,[.733,3.408,.049],[.947,3.493,.126],[1.025,3.501,.13],
    [1.14,3.465,.13],[1.342,3.329,.087],[1.41,3.311,.07],[1.437,3.331,.068],
    [1.414,3.453,.098],[1.425,3.478,.084],[1.48,3.49,.077],[1.54,3.466,.06],[1.61,3.366,.046]);
  blade(b);
}
