// Ava Platt's Cheese Factory gallery, June 2022 uploads; Balad review_photo-43296 shows the seams at table height.
export const section = {
  title: 'The Cheese Factory · five places by the windows',
  fa: 'چیز فکتوری · میز پنج‌نفره کنار پنجره‌ها',
  photos: [
    'https://avaplatt.com/wp-content/uploads/2022/06/DSC08007.jpg',
    'https://avaplatt.com/wp-content/uploads/2022/06/DSC08024-copy.jpg',
    'https://avaplatt.com/wp-content/uploads/2022/06/DSC01414-1-1.jpg',
    'https://avaplatt.com/wp-content/uploads/2022/06/DSC01422-1-copy.jpg',
    'https://cdn.balad.ir/crowd-images/review-photo/3JrSAGACoI8eCr.jpg'
  ],
  observed: 'Five pale wraparound chairs have channel-stitched inner backs, plain outer shells and four splayed timber legs. A thin stone top rests on a waisted wooden pedestal beside a stripe of square tiles. Blue booths, louvres and a green glazed urn line the windows.',
  estimated: 'Furniture dimensions and upholstery curves scaled from seat height. Window bays flattened, distances to the booths shortened. The table card uses the entrance lettering; its fine print and code are indistinct.',
  camera: [-.42, 1.57, 2.96], target: [0, .92, 0]
};

export function draw(b, sign) {
  const {sin, cos, PI} = Math, oak = 'wood:#af8055', dark = 'metal:#29272a', navy = 'fabric:#233444';
  const back = 'fabric:#adaaa5', seat = 'fabric:#d6cec2', welt = 'fabric:#bfafa0', stone = 'stone:#f4ede0';
  // Join two open sections of a loft. The chair's local +z points away from the table.
  function bridge(a, c, key) {
    for (let j = 1; j < a.length; j++) b.quad(key(j), a[j-1], c[j-1], c[j], a[j]);
  }
  function chair(x, z, angle, radius, close) {
    const s = sin(angle), c = cos(angle);
    const p = (u,y,v) => [x+c*u+s*(radius+v), y, z-s*u+c*(radius+v)];
    for (const i of [-1,1]) for (const j of [-1,1]) {
      const foot = p(i*.205, .008, j*.193);
      b.disc('#594432', foot[0], foot[2], 0, .023, .022, .003, 7);
      b.rod(dark, p(i*.205, .003, j*.193), foot, .013, .013, 6);
      b.rod(oak, foot, p(i*.161, .412, j*.141), .013, .026, 8);
    }
    // The cushion is round at the back and squared off at the front.
    const m = close ? 16 : 12, rings = [[.217,.39,.2],[.237,.402,.221],[.237,.455,.222],[.224,.47,.21]];
    const cushion = Array.from({length:m}, (_,i) => {
      const t = 2*PI*i/m, bend = v => i <= m/2 ? v : Math.sign(v)*Math.sqrt(Math.abs(v));
      return rings.map(([a,h,d]) => p(a*bend(cos(t)),h,d*bend(sin(t))-.012));
    });
    cushion.forEach((v,i) => bridge(v, cushion[(i+1)%m], j => j===1 ? welt : seat));
    for (const k of [0,3]) for (let i=1; i<m-1; i+=2)
      b.quad(k ? seat : back, ...[0,i,i+1,i+2].map(j => cushion[j][k]));

    // Sloping wings flatten towards the rolled top. Recess every second inner rib at the stitch.
    const n = close ? 24 : 14;
    function shell(i) {
      const t = i*2/n-1, a = t*PI/2, fold = i%2 ? .009 : 0;
      const q = (w,y,v,d,drop=0,f=0) => p((w-f)*sin(a), y-drop*t**10, v-d+(d-f)*cos(a));
      return [q(.242,.396,.226,.273), q(.244,.556,.247,.275), q(.242,.61,.253,.25),
        q(.214,.875,.289,.096,.06), q(.207,.896,.282,.088,.061), q(.199,.9,.263,.077,.061),
        q(.19,.89,.241,.065,.061,fold*.6), q(.19,.872,.237,.066,.059,fold),
        q(.197,.606,.201,.207,0,fold), q(.196,.551,.194,.225,0,fold), q(.194,.41,.178,.222,0,fold)];
    }
    for (let i=0; i<n; i++) {
      const a = shell(i), d = shell(i+1);
      bridge(a, d, j => j<5 ? back : j===5 ? welt : seat);
      b.quad(back,a[0],a[10],d[10],d[0]);
    }
    for (const i of [0,n]) {
      const a = shell(i);
      for (let j=0; j<4; j++) b.quad(welt,a[j],a[j+1],a[9-j],a[10-j]);
      b.quad(welt,a[4],a[5],a[6],a[6].map((v,k) => (v+a[4][k])*.5));
    }
  }

  function service(x,z,close) {
    b.box('wood:#885735',x,.76,z,.115,.033,.055);
    b.box('#35383b',x,.793,z,.093,.173,.005);
    b.box('#f5eddb',x,.882,z+.003,.061,.061,.001);
    if (close) {
      for (let i=0; i<9; i++) for (let j=0; j<9; j++)
        if ((3*i+5*j+i*j)%7<3) b.quad(dark, ...[[0,0],[1,0],[1,1],[0,1]].map(([u,v]) =>
          [x+(i+u-4.5)*.006,.885+(j+v)*.006,z+.0045]));
      sign(x,.843,z+.003,.086,.029,'','The Cheese Factory','transparent','#f2e7d0');
    }
    for (const j of [-1,1]) {
      const u = x+j*.029;
      b.lathe('glass:#d7e5df',u,z+.067,.76,[[.024,0],[.018,.047],[.026,.092],[.02,.113]],8);
      b.disc(j<0 ? '#efe8d8' : '#593e2c',u,z+.067,.762,.016,.016,.068,8);
      b.disc('metal:#c8b596',u,z+.067,.872,.02,.02,.012,8);
      b.box('#f4ebde',x+j*.004,.76,z-.056,.083,.101+j*.005,.028);
    }
  }
  function pendant(x,z,h) {
    b.rod(dark,[x,h+.165,z],[x,3.8,z],.005);
    b.lathe(dark,x,z,h,[[.033,.099],[.022,.186],[.027,.221]],10);
    b.lathe('glass:#ffe3ab',x,z,h,[[.003,0],[.071,.009],[.092,.029],[.092,.048],[.033,.104]],12);
    b.disc('glow:#ffcf77',x,z,h+.024,.017,.017,.084,8);
  }
  function dining(x,z,angle,close) {
    const r = close ? .685 : .55, m = close ? 5 : 4, n = close ? 48 : 28;
    b.disc('#604932',x,z,.001,.246,.246,.011,n);
    b.lathe(oak,x,z,.012,[[.23,0],[.23,.024],[.214,.038],[.099,.044],[.069,.318],[.084,.385],[.174,.706]],n);
    b.disc('wood:#76543c',x,z,.718,.205,.205,.013,n);
    b.lathe('stone:#d8cab6',x,z,0,[[.002,.729],[r-.006,.729],[r,.735]],n);
    b.disc(stone,x,z,.735,r,r,.025,n);
    for (let i=0; i<m; i++) chair(x,z,angle+2*PI*i/m,r+.088,close);
    service(x,z,close);
    pendant(x,z,close ? 2.06 : 2.18);
  }
  dining(0,0,-.55,true);
  dining(-1.83,-2.14,.66,false);
  dining(1.95,-1.98,.86,false);

  // Stagger the timber joints across the narrow ceramic inlay.
  b.box('wood:#684d38',0,-.107,-1.2,12,.104,9);
  const boards = ['wood:#ac8760','wood:#b9936e','wood:#ae8964','wood:#b78f69'];
  for (let i=0; i<60; i++) for (let j=0; j<6; j++) {
    const l = -7.5+1.8*j+i%3*.6, a = Math.max(-5.7,l), d = Math.min(3.3,l+1.8);
    if (d-a>.01) b.floor(boards[(i*3+j)%4],i*.2-5.9,(a+d)/2,.198,d-a-.002,0);
  }
  for (let i=0; i<90; i++) b.floor('stone:#dfcdb2',.34,i*.1-5.65,.098,.097,.001);

  // Glazed perimeter: concrete diagonals pass behind the upholstered benches.
  b.box('glass:#f9e9cf',0,0,-5.65,12,3.8,.032);
  for (let i=-4; i<=4; i++) b.box('metal:#846f5b',i*1.49,0,-5.6,.052,3.8,.066);
  for (const y of [.08,1.52,2.96]) b.box('metal:#846f5b',0,y,-5.596,12,.039,.061);
  for (const s of [-1,1]) {
    for (const x of [.32,5.48]) {
      const end = x+(x<1 ? 1 : -1)*1.68;
      const edge = (u,y) => [[-.215,-.16],[.215,-.16],[.215,.16],[-.215,.16],[-.215,-.16]].map(([v,d]) => [s*u+v,y,d-5.36]);
      bridge(edge(x,0),edge(end,3.8),() => 'concrete:#998f81');
    }
    for (const x of [2.62,2.92,3.22]) b.box(oak,s*x,0,-5.5,.04,3.8,.071);
    for (let i=0; i<53; i++) b.box('wood:#956441',s*2.92,.06+i*.07,-5.51,.59,.018,.052);
    const u = 2.84*s;
    b.box(oak,u,.09,-4.75,3.64,.315,.61);
    b.box(navy,u,.374,-4.74,3.64,.097,.58);
    for (let i=0; i<26; i++) b.box(navy,u-1.75+i*.14,.42,-4.98,.136,.51,.163);
    for (const x of [u-1.76,u+1.76]) b.box(oak,x,.085,-4.69,.13,.79,.78);
    for (const x of [u-.82,u+.82]) {
      b.disc(dark,x,-4.1,.003,.218,.218,.033,14);
      b.rod(dark,[x,.036,-4.1],[x,.722,-4.1],.042);
      b.box(oak,x,.722,-4.1,1.16,.038,.704);
      pendant(x,-4.1,2.09);
    }
  }
  // Swollen, ringed green planter between booths and the overhanging sprays of leaves.
  b.lathe('#163f36',0,-4.25,0,[[.21,0],[.315,.67],[.32,.81],[.305,.86],[.31,.89],[.215,1],[.195,1.21],[.217,1.23],[.21,1.25],[.18,1.25]],20);
  b.disc('#30281e',0,-4.25,1.19,.189,.189,.018,16);
  for (let i=0; i<16; i++) {
    const x = .89*sin(i*2.4), y = 2.55-.38*Math.abs(x)+.15*sin(i*4), z = -4.25+.41*cos(i*2.4);
    b.rod('wood:#53422a',[0,1.19,-4.25],[x,y,z],.029,.01,5);
    for (let j=0; j<13; j++) {
      const t = j*2.4+i, l = .26+.11*cos(j), h = .32+.17*sin(j+i);
      const leaf = (d,k,v) => [x+d*l*cos(t)-k*sin(t),y-v,z+d*l*sin(t)+k*cos(t)];
      const key = ['#49582b','#364a29','#627132','#294631'][j%4];
      b.quad(key,leaf(0,0,0),leaf(.63,.05,.024),leaf(1,0,h),leaf(.63,-.05,.024));
    }
  }
  b.box('#242125',0,3.8,-1.2,12,.08,9);
  for (let i=-6; i<=6; i++) b.box(dark,i,3.54,-1.2,.038,.264,9);
  for (let i=-5; i<=5; i++) for (let j=0; j<8; j++)
    b.box('wood:#805335',i+.5,3.57,-3.9+.11*j+(i%2)*1.25,.95,.043,.038);
}
