export const section = {
  title: 'Didvan Optic · window and entrance, unit 108',
  fa: 'ویترین و ورودی عینک دیدوان، واحد ۱۰۸',
  photos: [
    // Balad, Galleria Velenjak, poi_photo-1171982 (8 September 2022).
    'https://cdn.balad.ir/crowd-images/all/original/3f29070a25c6407ba3bdc6ca982a4d5c-IMG_20220908_114048.jpg'
  ],
  observed: 'DIDVAN OPTIC and دیدوان above two bays, 108 on the dividing pier. Open metal-framed glass door, raked silver window sill, faceted champagne counter, tiered eyewear, red shelf backs and inverted triangular pendant lights.',
  estimated: 'Bay widths and door swing reconstructed from an oblique view. Shop depth is compressed; repeat shelving, frame styles, case divisions and positions behind the glass are approximate.',
  camera: [0.48, 1.65, 3.84], target: [0.14, 1.7, 0]
};

export function draw(b, sign) {
  const ivory = 'stone:#f4eadb', trim = 'stone:#fff6e8', foot = 'stone:#302528';
  const steel = 'metal:#d1c9be', shade = 'metal:#554d4c', brass = 'metal:#e4b574';
  const pane = 'glass:#c7e0da', ink = '#19171a', lamp = 'glow:#fff3dc';
  const box = (...args) => b.box(...args);
  const face = (k,x,y,z,w,h) => b.quad(k,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  // A cut strip with horizontal end cuts, used for the raised letters and the cabinet marquetry.
  function strip(k,x,X,y,Y,z,w,d) {
    const p = [[x-w/2,y,z],[x+w/2,y,z],[X+w/2,Y,z],[X-w/2,Y,z]];
    const q = p.map(([a,c]) => [a,c,z-d]);
    b.quad(k,...p);
    for (let i=0;i<4;i++) b.quad(k,p[i],q[i],q[(i+1)%4],p[(i+1)%4]);
  }

  // Polished corridor border, shop floor and soffits.
  box('stone:#efe8e0',0,-.09,-1.37,6.94,.09,2.98);
  box('stone:#906450',0,-.09,.49,6.94,.09,.74);
  box(foot,0,-.09,.88,6.94,.09,.04);
  box('stone:#b89e84',0,-.095,2.9,6.94,.09,4);
  for (let i=-3;i<=3;i++) for (let j=0;j<4;j++)
    b.floor((i+j)%2 ? 'stone:#dfc5a5' : 'stone:#e4ccae',i*.99,1.4+j,.987,.997,0);
  box('plaster:#f5ece1',0,3.46,2.35,6.94,.12,5.1);
  box('plaster:#fbf4ed',0,2.76,-1.5,5.65,.12,2.66);
  for (const z of [1.32,3.98]) for (const [w,h] of [[.11,.025],[.064,.049]])
    box(trim,0,3.46-h,z,6.94,h,w);
  for (const z of [-2.04,-.55,.87,2.92]) for (const x of [-2.02,0,2.02]) {
    const y = z>0 ? 3.46 : z< -1 ? 2.76 : 2.58;
    b.disc(steel,x,z,y-.016,.093,.093,.016,16);
    b.disc(lamp,x,z,y-.022,.074,.074,.008,16);
  }
  for (const s of [-1,1]) {
    box('plaster:#e7d8ca',s*3.13,0,-1.495,.66,3.46,2.73);
    const x = s*3.13;
    box(ivory,x,.115,.18,.66,3.345,.62);
    for (const [y,w,h] of [[0,.76,.115],[.115,.75,.03],[.145,.72,.055],[.2,.69,.024],
      [3.25,.69,.03],[3.28,.72,.046],[3.326,.755,.028],[3.354,.79,.06],[3.414,.83,.046]])
      box(y ? trim : foot,x,y,.18,w,h,w-.04);
    // Shallow flutes run round both returns of the mall's stone pilasters.
    for (let i=-6;i<=6;i++) for (const side of [-1,0,1]) {
      const at = (u,r,h) => side ? [x+side*(.33+r),h,.18+u] : [x+u,h,.49+r];
      const arc = (j,h) => at(.046*i+.01*j,.0026*j*j,h);
      for (let j=-2;j<2;j++) b.quad(ivory,arc(j,.224),arc(j+1,.224),arc(j+1,3.25),arc(j,3.25));
    }
    // Two recessed fascia panels and nested bright / dark glazing channels.
    const c = 1.48*s;
    box(ivory,c,2.58,-.012,2.64,.88,.344);
    for (const y of [2.67,3.43]) box(trim,c,y-.022,.193,2.61,.044,.066);
    for (const a of [-1,1]) {
      box(trim,c+1.285*a,2.692,.193,.04,.716,.066);
      for (const [u,z,w,k] of [[1.29,.013,.06,steel],[1.257,.005,.009,shade],[1.301,.075,.014,steel]])
        box(k,c+a*u,0,z,w,2.58,.13);
    }
    box(steel,c,2.51,.012,2.52,.07,.135);
    box(shade,c,2.519,.083,2.52,.012,.007);
    box(ivory,c,2.58,-.68,2.64,.18,1.02);
  }
  box(ivory,0,.115,-.012,.32,3.345,.344);
  box(foot,0,0,-.008,.32,.115,.352);
  box(shade,0,2.103,.17,.22,.134,.02);
  box(steel,0,2.109,.182,.21,.122,.01);
  sign(0,2.17,.19,.175,.119,'','108','transparent',ink);
  box('#262733',0,1.39,.166,.242,.458,.012);
  face('#d8a444',0,1.39,.174,.242,.072);
  for (let i=0;i<6;i++) face('#928b7f',0,1.54+i*.044,.175,i%2 ? .092 : .153,.005);

  // Mirrored first D, open A and small right-aligned OPTIC as on the stone lintel.
  const y = 2.984, Y = 3.26;
  for (const [x,s] of [[-2.061,-1],[-1.88,1]]) {
    box(ink,x,y,.182,.048,Y-y,.044);
    const edge = (i,r) => [x+s*(.067+r*Math.cos(i*Math.PI/16)),3.122+r*Math.sin(i*Math.PI/16),.204];
    for (let i=-8;i<8;i++) {
      const a=edge(i,.138), c=edge(i+1,.138);
      b.quad(ink,a,c,edge(i+1,.091),edge(i,.091));
      b.quad(ink,a,c,[c[0],c[1],.16],[a[0],a[1],.16]);
    }
    for (const h of [y,Y-.047]) box(ink,x+s*.0455,h,.182,.043,.047,.044);
  }
  for (const x of [-1.97,-1.016,-.81]) box(ink,x,y,.182,.048,.276,.044);
  for (const s of [-1,1]) {
    strip(ink,-1.534+s*.012,-1.534+s*.109,y,Y,.205,.048,.045);
    strip(ink,-1.275+s*.109,-1.275+s*.012,y,Y,.205,.048,.045);
  }
  strip(ink,-.815,-1.011,y,Y,.206,.052,.046);
  sign(-1.003,2.866,.174,.46,.115,'','OPTIC','transparent',ink);
  sign(1.47,3.035,.175,1.27,.384,'دیدوان','','transparent',ink);
  sign(1.48,3.05,.198,1.27,.384,'دیدوان','','transparent','#c6a066');

  // Fixed pane and inward-opening door, with paired hinge leaves and tube pulls.
  face(pane,-2.11,.064,0,1.25,2.4);
  for (const h of [.014,2.448]) box(steel,-2.11,h,0,1.26,.062,.047);
  for (const x of [-1.49,-.246,-.836]) box(steel,x,.014,x===-.836 ? -1.1 : 0,.048,2.496,.048);
  b.quad(pane,[-.246,.064,0],[-.836,.064,-1.1],[-.836,2.46,-1.1],[-.246,2.46,0]);
  for (const h of [.046,2.475]) b.rod(steel,[-.246,h,0],[-.836,h,-1.1],.043,.043,4);
  for (const h of [.13,1.21,2.26]) b.disc(shade,-.239,-.031,h,.021,.021,.14,10);
  for (const z of [-.072,.072]) {
    b.disc(steel,-1.57,z,.58,.019,.019,1.14,12);
    for (const h of [.665,1.635]) b.rod(steel,[-1.57,h,z],[-1.57,h,0],.014);
  }
  box(foot,1.48,0,0,2.64,.115,.32);
  box(ivory,1.48,.115,0,2.62,.055,.32);
  b.quad(steel,[.22,.17,.16],[2.74,.17,.16],[2.74,.25,.016],[.22,.25,.016]);
  box(steel,1.48,.17,-.066,2.52,.08,.165);
  face(pane,1.48,.25,.003,2.52,2.26);
  face('glass:#85a39a',1.48,.25,.007,.008,2.26);

  // Rimmed lenses, nose bridge, temples and individual display blocks.
  function glasses(x,h,z,i) {
    const rim = [ink,brass,'#713e30','#f6ecda','#193a34'][i%5];
    const lens = ['#49374b','#43342f','#254948','#433b40'][i%4];
    box(i%3 ? '#302526' : '#f7ecdb',x,h,z-.044,.156,.025,.113);
    box(steel,x,h+.025,z-.005,.012,.029,.012);
    box(rim,x,h+.054,z,.036,.006,.007);
    for (const s of [-1,1]) {
      const p = (j,r) => {
        const a = j*Math.PI/6, v = Math.sin(a);
        return [x+s*(.04+r*.032*Math.cos(a)),h+.052+r*(.022+.002*(i%3))*v,z];
      };
      for (let j=0;j<12;j++) {
        b.quad(rim,p(j,1),p(j+1,1),p(j+1,.85),p(j,.85));
        if (j<6) b.quad(lens,p(j,.85),p(j+1,.85),p(-j-1,.85),p(-j,.85));
      }
      box(rim,x+s*.07,h+.057,z-.055,.005,.007,.11);
      face('#baa99a',x+s*.04-.01,h+.062,z+.001,.014,.0025);
    }
  }
  box('plaster:#f3e8d8',0,0,-2.79,5.6,2.76,.14);
  for (const c of [-1.35,1.35]) {
    box('wood:#b8855f',c,.06,-2.55,2.43,.782,.34);
    box('fabric:#853833',c,.842,-2.663,2.43,1.28,.105);
    box(brass,c,2.12,-2.51,2.5,.105,.35);
    for (const s of [-1,1]) box(brass,c+1.208*s,0,-2.51,.084,2.12,.35);
    for (let j=0;j<4;j++) {
      const h = .84+j*.319;
      box(brass,c,h,-2.47,2.34,.042,.28);
      box('glow:#ffda92',c,h-.006,-2.38,2.27,.006,.017);
      for (let i=-2;i<=2;i++) glasses(c+i*.428,h+.042,-2.361,i+j*2+3);
    }
    // Suspended inverted tetrahedral light, open brass ribs around the bulb.
    const tip = [c,1.777,-.95], cap = [[c-.295,2.118,-.79],[c+.295,2.118,-.79],[c,2.118,-1.25]];
    b.rod(shade,[c,2.58,-.95],[c,1.99,-.95],.004);
    b.disc(brass,c,-.95,1.951,.022,.022,.067);
    b.ball(lamp,c,1.904,-.95,.044,.065,.044);
    for (let j=0;j<3;j++) {
      b.rod(brass,cap[j],[c,2.118,-.95],.006);
      b.rod(brass,cap[j],cap[(j+1)%3],.016);
      b.rod(brass,cap[j],tip,.021);
      b.rod('glow:#ffe5a7',cap[j],[c,1.813,-.922],.011);
    }
  }
  // Champagne and mirror chevrons beneath the three glass display tiers.
  box(foot,1.48,0,-.49,2.08,.105,.48);
  box('wood:#cda16f',1.48,.105,-.485,2.18,.708,.54);
  for (let i=0;i<3;i++) {
    const x = .76+i*.72;
    b.quad(steel,[x-.344,.81,-.21],[x+.344,.81,-.21],[x+.02,.144,-.21],[x-.02,.144,-.21]);
    for (const s of [-1,1]) strip(brass,x+s*.02,x+s*.344,.144,.81,-.195,.033,.02);
  }
  for (const x of [.39,2.57]) {
    b.quad(pane,[x,.81,-.755],[x,.81,-.215],[x,1.525,-.215],[x,1.525,-.755]);
    for (const z of [-.749,-.215]) box(steel,x,.81,z,.011,.715,.011);
  }
  face(pane,1.48,.81,-.215,2.18,.715);
  for (let j=0;j<=3;j++) {
    const h = .813+.236*j;
    box(j ? steel : brass,1.48,h,-.212,2.2,.014,.016);
    b.floor(j ? pane : trim,1.48,-.485,2.18,.54,h+.012);
    if (j<3) for (let i=0;i<7;i++) glasses(.58+i*.3,h+.012,-.29,i+j*3);
  }
  // Dark bowed showcase visible through the entrance.
  const c = -2.135;
  box('wood:#3f2622',c,0,-.96,1.05,.865,.53);
  box(brass,c,.1,-.682,.91,.705,.03);
  for (const s of [-1,1]) {
    b.quad(s<0 ? '#d9b588' : steel,[c,.1,-.665],[c+.016*s,.1,-.665],
      [c+.45*s,.805,-.665],[c,.805,-.665]);
    box(ink,c+s*.505,.865,-.695,.04,.69,.045);
  }
  face(pane,c,.865,-.695,1.05,.68);
  b.floor(pane,c,-.954,1.02,.52,1.203);
  const arch = t => [c+.512*t,1.62-.075*t*t,-.694];
  for (let j=-6;j<6;j++) b.rod(ink,arch(j/6),arch((j+1)/6),.028,.028,5);
  for (let i=0;i<4;i++) for (const h of [.865,1.203]) glasses(c-.35+i*.235,h,-.787,i);
}
