// Tirajeh 2, Balad gallery 6IQSwag0LcGhui. In order: poi_photo-283702
// (arcade), poi_photo-283698 and poi_photo-283697 (gallery edges across the void).
const source = 'https://cdn.balad.ir/crowd-images/all/original/6IQSwag0LcGhui-';
export const section = {
  title: 'Arcade gallery · the little locomotive',
  fa: 'گالری بازی و قطار کوچولو',
  photos: [source+'c6045f0cc2c24a0eb477221d8419afe0.jpg', source+'108d0c18e9fe4353a322f70070eab25f.jpg', source+'d5798953dadf4d1cb846cbf0f8cf52c3.jpg'],
  observed: 'A blue and scarlet engine with a flared yellow stack, a rocker on a stepped yellow plinth and twin red curtained cabinets lead a row of illuminated games. Wood-clad piers at the atrium edge, cream paving, recessed lights and a clear aisle beside the shop glass.',
  estimated: 'Scaled from people and floor joints. Ride mechanisms, obscured seats, cabinet art and screen graphics simplified; distant games and opposite gallery compressed. Lettering too small to read.',
  camera: [-3.69,1.63,3.24], target: [.92,1.42,.09]
};

export function draw(b) {
  const box = b.box.bind(b), rod = b.rod.bind(b), oval = b.ball.bind(b);
  const ink='#181827', blue='#25365c', red='#d31d23', wine='#87132a', sky='#77cddc', gold='#ffbd25';
  const steel='metal:#c4c0af', brass='metal:#e59c30', oak='wood:#694432', milk='#fff0cd';
  const warm='glow:#fff3ce', amber='glow:#ffcd37', ice='glow:#bfedff', pane='glass:#badde4';
  // Capped round trims facing the aisle or the side of a machine.
  function cap(c,x,y,z,r,d,s=0,n=16) {
    const p = t => [x+s*t,y,z+(s?0:t)];
    rod(c,p(0),p(d),r,r,n);
    rod(c,p(d),p(d+.001),r,0,n);
  }
  function shade(x,z,w,d) {
    b.floor('#c7ae8b',x,z,w+.14,d+.14,.002);
    b.floor('#99856d',x,z,w+.045,d+.045,.004);
    box(ink,x,.006,z,w,.072,d);
  }
  // The arcade follows +X. The glazed storefront faces it across the walkway.
  box('stone:#b9a991',6.3,-.24,.9,23.4,.23,10.8);
  for(let i=-6;i<20;i++) for(let j=-5;j<7;j++)
    b.floor((i*3+j)%7 ? 'stone:#efdfc2':'stone:#ebd9b8',.9*i+.45,.9*j+.45,.894,.894,0);
  box('plaster:#ffefd7',6.3,3.86,1.28,23.4,.28,10.04);
  for(let x=-3;x<=17;x+=2) for(const z of [-3,-1,1.4,3.7]) {
    b.lathe(steel,x,z,3.841,[[.087,.008],[.104,0],[.12,.02]],8);
    b.disc(warm,x,z,3.847,.089,.089,.006,8);
  }
  for(const x of [1,7,13]) {
    box(ink,x,3.84,.32,.6,.02,.56);
    for(let i=-3;i<=3;i++) box('#554942',x+i*.073,3.833,.32,.022,.01,.51);
  }
  box('#372729',6.3,0,6.12,23.4,3.9,.2);
  box(oak,6.3,3.27,5.25,23.4,.59,1.3);
  box(warm,6.3,3.23,4.78,23.4,.05,.06);
  for(let x=-4.5;x<18;x+=1.8) {
    box(pane,x,0,4.88,1.785,3.22,.024);
    box(steel,x-.89,0,4.85,.042,3.27,.09);
    box(steel,x,0,4.87,1.8,.075,.09);
    box('stone:#d6c6ab',x,.01,5.51,1.79,.24,1.02);
    box('plaster:#ab9076',x-.74,.25,5.88,.18,2.95,.25);
  }
  box('#473438',18,0,.4,.18,4,10);
  box(warm,17.89,3.24,.4,.08,.063,9.7);
  box('#1b1823',17.87,.28,1.8,.09,2.8,5.7);
  for(let i=0;i<6;i++) {
    const z=-.57+.946*i;
    box(i%2?'#473f4a':'#5a4a4b',17.8,.08,z,.06,2.02,.92);
    box(pane,17.57,.08,z,.012,2.05,.925);
    box(steel,17.55,.08,z-.467,.028,2.09,.025);
    box(warm,17.66,1.95,z,.08,.038,.46);
  }
  box(oak,17.3,.02,1.6,.47,.76,4.12);
  box('stone:#c49f78',17.3,.78,1.6,.56,.07,4.23);
  box(steel,17.62,2.14,1.8,.48,.06,5.74);
  // Layered gallery fascia and dark openings just visible behind the games.
  box('#3a2925',6.3,-2,-12,23.4,10,.26);
  for(const y of [-1.25,2.9]) {
    box('plaster:#f6e8d7',6.3,y,-11.2,23.4,.86,1.54);
    box('#362728',6.3,y+.17,-10.4,23.4,.085,.075);
    box(oak,6.3,y+.85,-10.42,23.4,.11,.14);
    box(pane,6.3,y+.94,-10.41,23.4,.87,.016);
    box(steel,6.3,y+1.79,-10.41,23.4,.055,.07);
    box(warm,6.3,y+3.99,-10.77,23.4,.06,.12);
    for(let i=0;i<18;i++) {
      box(oak,1.3*i-5,y+.9,-11.1,.14,3.25,.25);
      box('#392932',1.3*i-5,y+.93,-10.39,.039,.86,.036);
    }
  }
  for(let i=0;i<18;i++) {
    const x=1.3*i-4.75;
    box(pane,x,.08,-4.43,1.285,.95,.018);
    box(steel,x-.65,0,-4.43,.04,1.04,.05);
  }
  box(oak,6.3,1.02,-4.43,23.4,.065,.09);
  for(const x of [0,7.2,14.4]) {
    box(oak,x,0,-4.03,1.15,4,.93);
    for(let j=1;j<29;j++) b.quad('wood:#583524',[x-.565,j*.13,-3.56],[x+.565,j*.13,-3.56],[x+.565,j*.13+.009,-3.56],[x-.565,j*.13+.009,-3.56]);
    for(const s of [-1,1]) box(steel,x+.57*s,0,-3.56,.045,3.86,.044);
    box(oak,x,-1.7,-10.42,.88,9,.78);
    box('stone:#ece1cc',x,-1.7,-10,.18,9,.12);
  }

  // Twin red machines: cart wheels, hanging hoses and the side's theatre motif.
  for(const z of [-3.02,-2]) {
    shade(-.76,z,1.03,.86);
    box(wine,-.76,.11,z,1.12,1.99,1.012);
    box(red,-1.33,.16,z,.05,1.91,.96);
    box('#36234b',-1.365,.83,z,.03,.91,.78);
    box(pane,-1.41,.84,z,.012,.88,.79);
    box(steel,-1.42,1.063,z,.022,.021,.78);
    box('glow:#d29afb',-1.39,.88,z+.12,.012,.84,.042);
    box('#684688',-1.39,.88,z-.09,.012,.84,.115);
    for(const s of [-1,1]) {
      box(brass,-1.4,.79,z+s*.425,.08,1.01,.066);
      box(ice,-1.385,.87,z+s*.34,.02,.85,.035);
      box('#ffa48f',-1.36,.2,z+s*.482,.06,1.84,.026);
      cap(ink,-1.3,.16,z+s*.344,.154,.11,-1);
      cap(steel,-1.41,.16,z+s*.344,.116,.012,-1);
      cap(brass,-1.423,.16,z+s*.344,.05,.02,-1,8);
      for(let j=0;j<7;j++) box(amber,-1.445,.865+j*.136,z+s*.425,.014,.036,.034);
    }
    for(const y of [.8,1.77]) box(brass,-1.4,y,z,.08,.065,.91);
    cap(brass,-1.36,1.926,z,.148,.027,-1);
    cap(warm,-1.39,1.926,z,.104,.012,-1,6);
    box(ink,-1.43,.675,z,.24,.085,.76);
    cap(brass,-1.54,.63,z,.084,.025,-1);
    for(let i=0;i<12;i++) {
      const p=t=>[-1.62-.37*Math.sin(t),.67-.52*Math.sin(t)**2,z-.25*Math.cos(t)];
      rod(ink,p(i*Math.PI/12),p((i+1)*Math.PI/12),.019,.019,5);
    }
  }
  box(red,-.76,.14,-1.477,1.11,1.95,.034);
  box(blue,-.76,.83,-1.45,.84,.83,.03);
  for(const y of [.81,1.66,2.075]) box(brass,-.76,y,-1.421,1.04,.052,.044);
  for(const s of [-1,1]) {
    box(gold,-.76+s*.445,.79,-1.422,.038,.9,.038);
    for(let i=0;i<3;i++) {
      const x=-.76+s*(.115+i*.105), u=-.76+s*(.284+i*.045);
      b.quad(i%2?ink:milk,[x,1.63,-1.428],[x+s*.105,1.63,-1.428],[u+s*.045,1.1,-1.42],[u,1.1,-1.42]);
      b.quad(i%2?ink:milk,[x,.83,-1.428],[x+s*.105,.83,-1.428],[u+s*.045,1.1,-1.42],[u,1.1,-1.42]);
    }
    rod(brass,[-.76+.51*s,1.84,-1.44],[-.76+.31*s,2.04,-1.44],.034,.034);
  }
  oval('#532445',-.76,1.174,-1.425,.242,.34,.018);
  oval('#845c84',-.76,1.08,-1.407,.199,.114,.015);
  for(const y of [.805,1.68]) for(let i=-2;i<=2;i++) oval(gold,-.76+i*.15,y,-1.409,.099,.085-.02*Math.abs(i),.022,6);

  // Two rocker plinths with low steps, token box, rubber boot and rounded seat.
  function rocker(x,z,base,body) {
    shade(x-.09,z,.98,.79);
    box(base,x-.09,.07,z,1.04,.16,.85);
    box(base,x+.054,.225,z,.74,.113,.84);
    box(base,x-.464,.22,z-.175,.25,.548,.42);
    oval(base,x-.464,.762,z-.175,.126,.069,.21,8);
    box(ink,x-.464,.337,z+.04,.188,.416,.024);
    box(steel,x-.464,.592,z+.056,.104,.112,.01);
    box(ink,x-.464,.64,z+.064,.077,.012,.009);
    cap(amber,x-.464,.4,z+.056,.026,.008);
    box(ink,x-.59,.117,z-.187,.013,.234,.316);
    for(let i=0;i<5;i++) box('#594d43',x-.6,.158+.033*i,z-.187,.009,.01,.25);
    b.lathe(ink,x,z,.337,[[.117,0],[.09,.06],[.057,.07],[.055,.16]],10);
    oval(body,x,.702,z,.236,.249,.443);
    oval(blue,x,.851,z-.18,.182,.087,.237);
    oval(blue,x,.9,z-.357,.174,.159,.07);
    for(const s of [-1,1]) {
      cap(gold,x+s*.16,.733,z+.054,.193,.069,s);
      cap(body,x+s*.229,.733,z+.054,.17,.017,s);
      for(let i=0;i<12;i++) cap(amber,x+s*.246,.733+.145*Math.sin(i*Math.PI/6),z+.054+.145*Math.cos(i*Math.PI/6),.009,.004,s,5);
      rod(steel,[x,.933,z+.117],[x+s*.361,.933,z+.117],.023);
      oval(milk,x+s*.325,.933,z+.117,.072,.036,.035,6);
      oval(milk,x+s*.198,.542,z+.27,.084,.037,.13,7);
    }
    oval(body,x,.961,z+.196,.185,.185,.177);
    oval(milk,x,1.151,z+.225,.19,.16,.18);
    cap(ink,x,1.144,z+.384,.05,.032);
    oval(base,x,1.31,z+.19,.279,.057,.2);
  }
  rocker(-1.43,-.02,'#ffd322',red);
  rocker(3.2,-.25,'#58cf32',gold);

  // Rocking locomotive: footboard, paired driving wheels, boiler and curved pilot.
  shade(0,-.04,.85,1.46);
  box(blue,0,.06,-.04,.9,.122,1.54);
  box(ink,0,.18,-.08,.38,.16,.69);
  box(milk,0,.31,-.02,.91,.081,1.56);
  box(red,0,.387,-.07,.72,.188,1.39);
  box(red,0,.53,-.665,.714,.47,.137);
  box(blue,0,.558,-.397,.56,.11,.366);
  box(blue,0,.648,-.611,.554,.277,.095);
  box(red,0,.56,-.029,.753,.505,.28);
  for(const s of [-1,1]) {
    for(const z of [-.49,.001,.426]) {
      cap(blue,s*.33,.415,z,.147,.08,s);
      cap(red,s*.41,.415,z,.113,.02,s);
      cap(brass,s*.43,.415,z,.042,.016,s);
    }
    rod(steel,[s*.447,.42,-.49],[s*.447,.42,.426],.022);
    box(sky,s*.38,.591,-.03,.021,.43,.251);
    cap(wine,s*.39,.86,-.03,.101,.017,s);
    cap(amber,s*.407,.86,-.03,.073,.01,s);
    rod(steel,[s*.25,.97,-.12],[s*.25,1.048,-.307],.02);
  }
  rod(ink,[-.31,1.048,-.307],[.31,1.048,-.307],.032);
  cap(blue,0,.746,.079,.335,.586);
  cap(sky,0,.746,.127,.343,.464);
  cap(red,0,.746,.652,.333,.075);
  cap(milk,0,.746,.727,.275,.012);
  cap(ink,0,.746,.74,.129,.015);
  cap(amber,0,.746,.756,.083,.01);
  b.lathe(sky,0,.399,1.013,[[.165,0],[.127,.29],[.19,.315]],16);
  b.lathe(red,0,.399,1.288,[[.183,0],[.227,.197],[.225,.217],[.166,.218],[.156,.128]],16);
  b.lathe(gold,0,.399,1.324,[[.194,0],[.222,.128]],16);
  b.disc(ink,0,.399,1.409,.163,.163,.016);
  cap(red,0,1.115,.545,.126,.112);
  cap(amber,0,1.115,.659,.073,.019);
  for(let i=-2;i<=2;i++) {
    const p=(u,y,r)=>[r*Math.sin(u*.32),y,.299+r*Math.cos(u*.32)];
    const band=(c,h,l,r,w)=>b.quad(c,p(i-w,l,r),p(i+w,l,r),p(i+w,h,r-.034),p(i-w,h,r-.034));
    band(red,.532,.245,.643,.5);
    band(amber,.486,.281,.65,.334);
    rod(red,p(i-.5,.532,.609),p(i+.5,.532,.609),.023);
    if(Math.abs(i)===2) {
      const s=i/2;
      b.quad(wine,p(2.5*s,.245,.643),p(2.5*s,.532,.609),[.35*s,.532,.51],[.35*s,.245,.51]);
    }
  }

  // Luminous yellow double cabinet, then the paired racing games down the gallery.
  for(const [x,c] of [[.62,'#398442'],[1.76,gold],[2.76,gold]]) {
    shade(x,-1.84,.91,.88);
    box(c,x,.076,-1.84,.975,2,.918);
    box('#503445',x,.81,-1.377,.88,.98,.021);
    for(const s of [-1,1]) box(ice,x+s*.403,.81,-1.319,.046,1,.065);
    box(pane,x,.864,-1.292,.832,.94,.015);
    box(c===gold?amber:red,x,1.815,-1.345,.917,.194,.14);
    box(c,x,.706,-1.237,.91,.125,.337);
    for(let i=-2;i<=2;i++) {
      box(i%2?warm:sky,x+.14*i,.837,-1.336,.106,.145+.092*Math.cos(i*3),.062);
      box(warm,x+.14*i,1.876,-1.264,.078,.061,.03);
    }
  }
  for(const [x,c] of [[4.39,red],[5.65,red],[7.34,ink],[8.6,ink],[10.23,'#29986a']]) {
    shade(x,-.64,1.05,2.19);
    box(c,x,.076,-.64,1.1,.113,2.24);
    box(c,x,.184,-1.45,1.086,1.87,.65);
    box(ink,x,.924,-1.09,.986,.91,.1);
    for(const s of [-1,1]) box(amber,x+s*.519,1,-1.068,.038,.892,.16);
    box(ice,x,1.315,-1.034,.862,.422,.024);
    box('#7a4264',x,1.023,-1.034,.862,.293,.024);
    b.quad(blue,[x-.344,1.024,-1.015],[x+.344,1.024,-1.015],[x+.04,1.366,-1.015],[x-.04,1.366,-1.015]);
    box(c,x,1.858,-1.053,1.16,.268,.231);
    oval(c===ink?'glow:#fa90e9':warm,x,1.991,-.93,.346,.109,.063,8);
    box(blue,x,.19,-.281,.386,.385,1.22);
    oval(c,x,.54,-.281,.265,.322,.742,8);
    oval(ink,x,.76,.018,.22,.11,.397,8);
    oval(c,x,.813,-.62,.292,.204,.279,8);
    box(red,x,.538,.424,.262,.064,.061);
    rod(steel,[x-.428,.913,-.528],[x+.428,.913,-.528],.026);
    for(const s of [-1,1]) oval(ink,x+s*.37,.913,-.528,.093,.041,.045,6);
  }
}
