export const venue = {
  name: 'Sibil Cafe', fa: 'کافه سیبیل',
  photos: ['https://www.cafeyab.com/guide/sibil-cafe'], // item-5851b81ad54f9.jpg, oblique street view
  observed: 'CafeYab lists کافه سیبیل at 132 Somayeh, Tehran, about 34 m from this pin. The phone matches Balad PddU8Vp3XEdj4J (کافه سبیل, Somayeh). Black split-stone surround, recessed brown-framed glazing with right door and transom, hanging greenery, two-tone poster, lantern, cooler and a projecting lightbox with raised moustache and Persian script.',
  estimated: '2016 listing; map pins disagree and the nearby Sebil entry may be a duplicate. Scale, stone courses, sign projection and door swing estimated. The crop misses the sill, paving and cooler top. Only the entrance is reconstructed; the dark vestibule stands in for access to the unpictured upstairs cafe.',
  width: 4.8, depth: 3.8, entry: .94, eye: [3, 3.15, .235], aim: [.3, .04],
  solids: [[0,-3.71,2.4,.09], [-2.31,-2.27,.09,1.35], [2.31,-2.27,.09,1.35],
    [-2,-.54,.4,.46], [2,-.54,.4,.46], [-.69,-.94,.97,.06], [.25,-1.56,.075,.63],
    [-1.32,-.44,.28,.26]]
};

const iron = 'metal:#1b1b20', rim = 'metal:#474349', bronze = 'metal:#382a29', ink = '#0c0c14';
const { cos, sin } = Math;

// Two faces of the projecting enamel box. Pen strokes in a 600 x 850 design grid.
function blade(b) {
  const x = .79, z = .59;
  b.box(iron,x,2.72,-.012,.075,1.28,.074);
  for (const y of [2.87,3.7]) b.box(iron,x,y,.11,.08,.048,.29);
  b.box(iron,x,2.75,z,.139,1.162,.743);
  b.box('glow:#fff7e2',x,2.763,z,.148,1.136,.72);
  b.box('metal:#58595d',x,2.766,.965,.13,.682,.012);
  b.box('glow:#f5f5ee',x,3.449,.965,.13,.446,.012);
  // The cut-outs reach past both edges of the lightbox. Give the curls a solid edge.
  const curl = [[6,387,405],[12,361,425],[28,337,451],[53,319,475],[88,306,505],[120,302,527],
    [153,306,546],[181,319,559],[202,337,568],[220,365,575],[246,412,585],[272,453,592],
    [302,489,598],[334,517,602],[367,537,604],[402,549,603],[439,552,597],[472,548,586],
    [496,538,572],[518,526,550],[536,509,515]];
  for (const side of [-1,1]) {
    const p = (u,v,r=.081) => [x+side*r, 3.899-v*.001336, z+side*(600-u)*.0012];
    for (const s of [-1,1]) {
      let prev;
      for (const [d,a,c] of curl) {
        const u=600+s*Math.min(d,314+.84*(d-314)), inset=Math.max(0,d-314)*.000335;
        const sec=[p(u,a,.075-inset),p(u,a,.101-inset),p(u,c,.101-inset),p(u,c,.075-inset)];
        if (prev) for (let j=0;j<4;j++) b.quad(j===1 ? ink : 'metal:#181820',prev[j],sec[j],sec[(j+1)%4],prev[(j+1)%4]);
        if (!prev || d===536) b.quad(ink,...sec);
        prev=sec;
      }
    }
    const stroke = (...pairs) => {
      let a,c;
      const smooth=[pairs[0]];
      for (let i=1;i<pairs.length;i++) for (const t of [.22,.78])
        smooth.push(pairs[i].map((n,j)=>n*t+pairs[i-1][j]*(1-t)));
      for (const [u,v,w,h] of [...smooth,pairs.at(-1)]) {
        const q=p(u,v), r=p(w,h);
        if (a) b.quad(ink,a,q,r,c);
        a=q; c=r;
      }
    };
    // کافه
    stroke([408,249,437,235],[399,214,427,203],[404,191,427,185],[420,173,436,174],
      [463,151,444,179],[477,181,463,212],[493,199,481,226],[518,203,505,227],
      [540,192,540,215],[549,168,571,189],[534,146,578,158],[514,141,564,134],
      [508,150,536,124],[516,168,504,130],[533,181,486,156],[512,191,489,183]);
    stroke([648,74,677,89],[620,99,644,116],[596,136,621,146],[585,172,609,182],
      [590,202,610,211],[606,224,620,224],[635,236,644,226],[679,237,676,217],
      [711,226,703,198],[736,205,721,173],[751,179,724,155],[744,159,704,159],
      [714,143,683,168],[685,141,666,183],[653,151,666,193],[638,170,643,182]);
    stroke([636,149,640,150],[681,114,681,124],[723,92,724,108],[765,79,762,106],
      [800,79,795,116],[828,87,827,135],[855,106,835,130]);
    // سبیل
    stroke([476,589,523,573],[477,634,516,626],[463,682,496,682],[432,730,454,730],
      [401,748,412,755],[378,744,375,761],[367,727,340,755],[370,695,321,730],
      [384,695,328,708],[405,700,351,688],[450,713,389,679],[512,732,458,693],
      [581,744,540,720],[650,747,607,734],[708,741,669,737],[765,725,729,730],[792,707,762,719]);
    stroke([482,666,480,692],[518,658,506,685],[535,671,542,676],[551,648,548,689],
      [595,633,562,701],[587,669,586,698],[608,687,611,691],[624,648,619,690],
      [667,633,641,699],[663,673,677,697],[689,677,711,688],[750,656,751,676],
      [808,636,798,661],[844,629,833,658],[869,635,843,665],[883,648,866,656]);
    for (const [u,v,r] of [[529,81,33],[468,781,28],[517,781,28],[593,782,28]])
      b.quad(ink,p(u-r,v-7),p(u+8,v-r),p(u+r,v+7),p(u-8,v+r));
  }
}

export function draw(b, sign) {
  const box = (...args) => b.box(...args);
  let seed = 57;
  const vary = () => (seed=seed*16807%2147483647)/2147483647;
  const cable = (key,r,...path) => {
    for (let i=1;i<path.length;i++) b.rod(key,path[i-1],path[i],r,r,5);
  };
  // Shallow entrance volume. The glazing is nearly a metre behind the stone.
  box('stone:#726b63',0,-.12,-.47,4.8,.12,.94);
  box('stone:#403938',0,-.12,-2.37,4.8,.12,2.86);
  box('plaster:#302828',0,0,-3.71,4.8,4.71,.18);
  box('concrete:#29252a',0,4.71,-1.953,4.8,.1,3.694);
  box('wood:#2b2223',0,2.65,-2.23,4.44,.11,2.78);
  for (const s of [-1,1]) {
    box('plaster:#393238',s*2.31,0,-2.31,.18,4.71,2.62);
    box('stone:#131319',s*2.037,0,-.553,.726,2.75,.894);
  }
  box('stone:#131319',0,2.75,-.553,4.8,1.96,.894);
  // Each lamina has riven facets, a broken lip and an undercut shadow.
  const slate=['stone:#29292f','stone:#353740','stone:#23242b','stone:#41424a','stone:#2c2d35'];
  function face(width,low,top,at) {
    for (let y=low;y<top-.002;) {
      let h=.045+vary()*.06;
      if (top-y<h+.028) h=top-y;
      for (let u=0;u<width-.002;) {
        let w=.22+.4*vary();
        if (width-u<w+.095) w=width-u;
        const section = t => {
          const d=.024+.053*vary(), p=(v,f)=>at(u+t,y+v*h,f);
          return [p(.01,0),p(.03+.29*vary(),d),p(.61+.36*vary(),d*.78+.019*vary()),p(.99,0)];
        };
        const a=section(.003), m=section(w*(.28+.18*vary())), c=section(w-.003);
        const tint=slate[Math.floor(vary()*slate.length)];
        b.quad(tint,...a); b.quad(tint,...c);
        let l=a;
        for (const r of w>.27 ? [m,section(w*(.51+.32*vary())),c] : [m,c]) {
          b.quad('#1c1c23',l[0],r[0],r[1],l[1]);
          b.quad(tint,l[1],r[1],r[2],l[2]);
          b.quad('stone:#505059',l[2],r[2],r[3],l[3]);
          l=r;
        }
        u+=w;
      }
      y+=h;
    }
  }
  face(4.8,2.75,4.81,(x,y,d)=>[x-2.4,y,d-.106]);
  for (const s of [-1,1]) {
    face(.726,0,2.75,(x,y,d)=>[s*(1.674+x),y,d-.106]);
    face(.813,0,2.68,(z,y,d)=>[s*(1.674-d),y,-.106-z]);
  }
  box(iron,0,2.68,-.52,3.35,.07,.91);
  for (let j=0;j<5;j++) box(j%2 ? bronze : rim,-1.8+j*.045,0,-.036,.025,2.72,.05);
  box(iron,2.366,0,-.06,.067,4.81,.1);
  for (const x of [-1.59,-1.02,.246,1.58]) {
    box(bronze,x,0,-.942,.07,2.68,.105);
    box(rim,x-.016,0,-.885,.008,2.68,.008);
  }
  for (const y of [.04,2.58]) box(bronze,-.68,y,-.94,1.84,.08,.1);
  box('glass:#464950',-.675,.12,-.936,1.84,2.46,.01);
  box(bronze,.914,2.21,-.941,1.34,.101,.117);
  box('glass:#505353',.914,2.311,-.935,1.3,.303,.01);
  box(bronze,.914,2.614,-.94,1.34,.066,.12);
  box('metal:#817c71',.914,.002,-.936,1.26,.012,.16);
  // Open leaf, pull and the notice with its little yellow sticker.
  for (const z of [-1.02,-2.154]) box(bronze,.246,.024,z,.076,2.164,.082);
  for (const y of [.025,2.105]) box(bronze,.246,y,-1.586,.075,.081,1.1);
  box('glass:#6d6665',.246,.106,-1.58,.01,2,1.08);
  box('#deddd2',.255,1.27,-1.53,.005,.72,.47);
  box('#eb982f',.26,1.336,-1.635,.004,.098,.159);
  for (const y of [1.356,1.406]) box('#93431d',.264,y,-1.635,.003,.008,.13);
  cable(rim,.018,[.27,.82,-2.132],[.353,.82,-2.132],[.353,1.28,-2.132],[.27,1.28,-2.132]);
  // Window poster: terracotta half, dark silhouette and folded cream paper.
  box('#d79d6d',-.431,1.68,-.923,.48,.774,.009);
  box('#bc5745',.003,1.68,-.923,.388,.774,.009);
  for (let j=0;j<15;j++) {
    const u=-.182+.023*j;
    b.quad('#d77f65',[u,2.445,-.916],[u+.004,2.445,-.916],[u+.055,2.308,-.916],[u+.051,2.308,-.916]);
  }
  const paper=(x,y,r,k,z)=>b.quad(k,[x-r,y,z],[x+.026,y+r*1.25,z],[x+r,y+.03,z],[x-.025,y-r*1.2,z]);
  paper(-.42,2.05,.157,'#b67b50',-.915); paper(-.458,2.075,.137,'#e3dfd9',-.91);
  b.quad('#351f25',[.06,1.8,-.912],[.166,1.81,-.912],[.108,2.26,-.912],[.064,2.31,-.912]);
  b.quad('#402530',[-.18,1.84,-.912],[-.077,1.88,-.912],[-.02,1.99,-.912],[-.18,1.99,-.912]);
  cable('#45232f',.012,[-.04,1.99,-.91],[-.01,2.09,-.91],[.036,2.114,-.91],[.077,2.08,-.91]);
  b.disc(rim,.73,-.51,2.657,.081,.081,.024,12);
  b.lathe('glow:#ffbd75',.73,-.51,2.649,[[0,0],[.052,0],[.055,.01]],12);

  // The two visible suspension points are staggered in the left reveal.
  for (const [x,y,z] of [[-1.23,1.53,-.42],[-1.435,.86,-.305]]) {
    cable(iron,.011,[-1.67,y+.545,z],[x,y+.545,z],[x,y+.51,z]);
    b.lathe('metal:#555248',x,z,y-.113,[[0,0],[.087,.006],[.132,.111],[.137,.13],[.12,.14]],12);
    for (let i=0;i<3;i++) cable('#c1bdb1',.004,[x,y+.52,z],[x+.13*cos(i*2.094),y+.015,z+.13*sin(i*2.094)]);
    for (let i=0;i<35;i++) {
      const a=i*2.4, r=.12+.136*vary(), fall=.045+.27*vary();
      const pt=(t,w=0,h=0)=>[x+r*t*cos(a)-w*sin(a),y+.09+.13*t-fall*t*t+h,z+r*t*sin(a)+w*cos(a)];
      cable('#41532b',.003,pt(0),pt(.57),pt(1));
      for (let j=0;j<7;j++) {
        const t=.26+j*.108, w=(j%2 ? 1 : -1)*(.035+.042*vary());
        const k=['#35532a','#76934a','#4a7034','#5b873e','#284720'][Math.floor(vary()*5)];
        b.quad(k,pt(t),pt(t,w*.63,.023),pt(t+.16,w,-.015),pt(t+.22,w*.38,.01));
      }
    }
  }
  // Evaporative cooler, pale vent blades, seam ribs and support steel.
  const mint='metal:#94b89e', chalk='metal:#e3e5da';
  box('metal:#688078',-.77,3.57,.356,.94,1.083,.834);
  for (const y of [3.571,4.594]) box(mint,-.77,y,.355,.978,.063,.87);
  for (const x of [-1.22,-.32]) {
    box(iron,x,3.505,.37,.036,.059,.92);
    box(iron,x,3.537,.36,.056,.04,.809);
    box(mint,x,3.62,.781,.064,.99,.036);
    box(iron,x,3.56,.799,.018,1.116,.02);
  }
  box(iron,-.77,3.497,.806,.963,.051,.041);
  for (let i=0;i<36;i++) {
    const y=3.696+i*.0245;
    b.quad(chalk,[-1.2,y,.79],[-.34,y,.79],[-.34,y+.019,.774],[-1.2,y+.019,.774]);
    for (const x of [-1.24,-.3]) {
      const u=x+(x<-.77 ? -.012 : .012);
      b.quad(chalk,[u,y,.16],[u,y,.73],[x,y+.019,.73],[x,y+.019,.16]);
    }
  }
  for (let i=0;i<5;i++) box(chalk,-1.186+i*.208,3.631,.785,.02,.968,.022);
  box(chalk,-.77,3.637,.782,.842,.06,.02);
  for (const x of [-1.129,-.41]) box(iron,x,3.674,.795,.05,.016,.009);
  // Meter, warning flash, trunking and loose wire above the entrance.
  box(iron,-2.157,2.358,-.06,.365,.494,.1);
  box('metal:#55565d',-2.157,2.385,-.019,.319,.432,.026);
  b.quad('#ffc34e',[-2.228,2.55,-.003],[-2.089,2.55,-.003],[-2.155,2.699,-.003],[-2.166,2.692,-.003]);
  b.quad(iron,[-2.153,2.655,-.001],[-2.179,2.592,-.001],[-2.146,2.606,-.001],[-2.16,2.617,-.001]);
  b.quad(iron,[-2.138,2.616,-.001],[-2.167,2.57,-.001],[-2.158,2.593,-.001],[-2.172,2.6,-.001]);
  box(iron,-2.17,.01,-.025,.035,2.35,.049);
  cable(iron,.013,[-2.2,2.81,-.021],[-2.34,3.18,-.021],[-2.24,3.48,-.021],[-2.2,3.85,-.021],[-2.1,3.92,-.021],[-2.14,3.57,-.021],[-2,3.18,-.021],[-2.1,2.81,-.021]);
  cable(rim,.016,[-2.03,2.82,-.024],[-1.93,3.24,-.024],[-1.59,3.55,-.024],[-1.21,3.55,-.024]);
  box(iron,1.628,3.649,-.027,1.532,.049,.043);
  cable(rim,.007,[.86,3.79,.02],[1.13,3.856,.03],[1.34,3.805,.055],[1.54,3.68,.04],[1.7,3.59,.03],[1.66,3.78,.047],[1.77,3.83,.03],[1.97,3.68,-.007]);
  // Right pier: six-pane taper, folded hood and finial.
  box(iron,2,2.55,-.008,.117,.327,.055);
  box(iron,2,2.786,.076,.039,.037,.19);
  b.lathe('glow:#f5c379',2,.16,2.489,[[.064,0],[.106,.227]],6);
  for (let i=0;i<6;i++) {
    const a=i*Math.PI/3;
    cable(iron,.011,[2+.064*cos(a),2.489,.16+.064*sin(a)],[2+.106*cos(a),2.718,.16+.106*sin(a)]);
  }
  b.lathe(iron,2,.16,2.427,[[0,0],[.026,.018],[.076,.05],[.076,.075]],6);
  b.lathe(rim,2,.16,2.703,[[.111,0],[.147,.013],[.126,.035],[.089,.09],[.033,.107],[.022,.146],[0,.175]],6);
  blade(b);
}
