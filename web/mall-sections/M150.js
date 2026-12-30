// Karnaval, Tandis Shopping Center, Tehran: atNTBqUQzgYLLaYn (approach), LNbzYlc8tt1DIXwE (gallery).
// https://www.karnaval.ir/things-to-do/tandis-shopping-center-tehran
// Balad 3W5iSmgeGqNGJO, poi_photo-864636, Amin Sanati, 2022-03-02 21:17 (night colours).
export const section = {
  title: 'Tandis at dusk · the three-shade lamps and crossing',
  fa: 'غروب تندیس؛ چراغ‌های سه‌کلاهک و گذرگاه ورودی',
  photos: [
    'https://media.karnaval.ir/uploads/2019/03/atNTBqUQzgYLLaYn-1551870473396.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/c7b9fea146434c7595521b429dbae2ea-ei_1646243296680.jpg',
    'https://media.karnaval.ir/uploads/2019/03/LNbzYlc8tt1DIXwE-1551870474800.jpg'
  ],
  observed: 'A zebra crossing meets two narrow steel hoops on small grey setts. Staggered dome lamps flank the approach, with a flower trough on the left and pots, steps and a descending white rail on the right. A striped lightbox sits over the doors.',
  estimated: 'The night photo shows blue light and warm windows higher up, not the pavement. The lamp glow and pools of light here are inferred. Grades, frontage depth and dimensions are approximate; poster graphics and the glimpse into the gallery are simplified.',
  camera: [0.17, 1.48, 6.96], target: [0.43, 1.38, -0.6]
};

export function draw(b, sign) {
  const box = (...p) => b.box(...p), rod = (...p) => b.rod(...p);
  const silver = 'metal:#abb8ca', steel = 'metal:#66788e', trim = 'metal:#303e56', warm = 'glow:#ffe1a3';
  const wave = i => (Math.sin(i * 42.07 + 8.3) + 1) / 2;
  const tint = (a, c, t) => 'stone:#' + a.map((v, i) => Math.round(v + (c[i] - v) * t).toString(16).padStart(2, '0')).join('');
  const slope = z => -(z + 1.35) * .034;
  const strip = (key, l, r, back, front, h = 0) => b.quad(key,
    [l,slope(back)+h,back], [l,slope(front)+h,front], [r,slope(front)+h,front], [r,slope(back)+h,back]);

  // The crossing falls away to the right of the dropped kerb.
  for (const [l,r,y,v] of [[-8.75,2.25,-.18,-.18],[2.25,3.39,-.18,-.41],[3.39,8.75,-.41,-.41]]) {
    b.quad('concrete:#283143',[l,y,2.25],[l,y,8],[r,v,8],[r,v,2.25]);
    b.quad('stone:#687789',[l,y,2.25],[r,v,2.25],[r,v+.06,2.25],[l,y+.06,2.25]);
  }
  for (let i=0;i<6;i++) {
    const z=2.58+i*.88;
    b.floor('concrete:#aaa9a4',-1.4,z,6.42,.39,-.176);
    for (let j=0;j<20;j++) b.floor('#4d5361',1.64-j*.31,z+.19*(j%2?1:-1),.06+.19*wave(j),.13*wave(i+j)+.02,-.173);
  }
  box('concrete:#465268',-3.25,-.42,-1.88,11,.42,1.06);
  strip('#343b4b',-2.25,2.25,-1.35,2.25,-.008);
  // Narrow, staggered setts. Vary their warmth and value by distance to each light.
  for (let j=0;j<26;j++) for (let i=0;i<21;i++) {
    const x=-2.25+(i-.5*(j%2))*.225, z=-1.35+j*3.6/26;
    const l=Math.max(-2.25,x), r=Math.min(2.25,x+.225);
    if (r-l<.02) continue;
    const pool=Math.exp(-.32*((x>0?x-2.08:x+3.45)**2+(z-1.85)**2));
    const door=Math.exp(-.48*(x*x+(z+1.35)**2));
    const key=tint([74,86,111],[218,183,130],.21*wave(i+31*j)+.78*pool+.53*door);
    strip(key,l+.004,r-.004,z,z+.131);
    b.quad('stone:#424658',[l,slope(z+.131),z+.131],[r,slope(z+.131),z+.131],[r,slope(z+.138)-.009,z+.138],[l,slope(z+.138)-.009,z+.138]);
  }
  box('stone:#60697d',-5.5,-.4,.45,6.5,.28,3.6);
  box('stone:#a59b90',-5.5,-.12,-.14,6.5,.12,2.42);
  box('stone:#b9a692',-5.5,-.12,1.24,6.5,.062,.36);
  box('stone:#555e73',5.5,-.57,-.08,6.5,.22,4.66);
  for (let i=0;i<3;i++) {
    const x=2.44+i*.38, h=.33-i*.11;
    box('stone:#897f7d',x,-.35,-.34,.38,h,4.14);
    box('stone:#cbb59a',x+.16,h-.35,-.34,.075,.014,4.14);
  }
  // White pipe guard on the falling edge.
  const rail=[[2.37,0,-2.14],[3.37,-.24,.05],[6.02,-.35,.05],[7.49,-.35,1.4]];
  rail.forEach(([x,y,z],i)=>{
    b.disc(steel,x,z,y,.101,.101,.066,10);
    rod(silver,[x,y,z],[x,y+1,z],.044);
    const [u,v,w]=rail[i-1]||[];
    if (i) for (const h of [.46,.91]) rod('metal:#c7c7c2',[u,v+h,w],[x,y+h,z],.033);
  });
  for (const x of [-1.77,.25]) {
    const z=1.91, y=slope(z);
    strip('stone:#383841',x-.19,x+.16,z-.04,z+.12,.005);
    for (const s of [-1,1]) {
      b.disc(steel,x+s*.112,z,y,.077,.077,.03,10);
      rod(silver,[x+s*.112,y,z],[x+s*.112,y+.758,z],.039,.039,10);
    }
    const bend=i=>[x-.112*Math.cos(i*Math.PI/12),y+.758+.112*Math.sin(i*Math.PI/12),z];
    for (let i=0;i<12;i++) rod('metal:#d3d0c3',bend(i),bend(i+1),.04,.04,10);
  }

  // Each round lantern has a stepped cap, an undercut dark seam and a shallow lens.
  for (const x of [-3.45,2.08]) {
    const z=1.85, y=slope(z);
    b.lathe(steel,x,z,y,[[.15,0],[.15,.04],[.104,.06],[.093,.24],[.067,.31]],14);
    rod(silver,[x,y+.24,z],[x,4.04,z],.071,.054,12);
    for (const [dx,h,dz] of [[.06,4.01,-.19],[.34,3.47,.05],[-.32,2.99,.11]]) {
      const u=x+dx, w=z+dz;
      rod(steel,[x,h-.05,z],[u,h-.05,w],.039);
      b.disc(steel,x,z,h-.09,.083,.083,.08,12);
      b.lathe(warm,u,w,h-.18,[[.012,0],[.133,.026],[.207,.097]],16);
      b.lathe('metal:#b0bbcf',u,w,h-.09,[[.24,0],[.249,.025],[.246,.077],[.22,.086],[.24,.11],[.223,.185],[.176,.252],[.101,.298],[.012,.32]],18);
      b.disc(trim,u,w,h-.007,.238,.238,.015,18);
    }
  }
  function shrub(x,y,z,r,flowers=false) {
    for (let i=0;i<36;i++) {
      const a=i*2.4, u=x+r*Math.cos(a)*Math.sqrt(i/36), v=z+r*Math.sin(a)*Math.sqrt(i/36);
      const h=y+r*(1.12-.49*i/36+.35*wave(i)), k=r*.33;
      const leaf=['#354632','#515832','#6d7443','#838246'][i%4];
      b.quad(leaf,[x,y,z],[u-k,h-k,v],[u,h+.06,v+k],[u+k,h-k,v-k]);
      b.quad(leaf,[x,y,z],[u,h-k,v-k],[u+k,h+.02,v],[u-k,h-k,v+k]);
      if (flowers && i%4===0) b.ball(i%8?'#efcec0':'#b12340',u,h+.04,v,.043,.039,.043,5);
    }
  }
  box('stone:#a79c8e',-4.1,-.12,1.91,2.35,.36,.62);
  box('#372e30',-4.1,.24,1.91,2.24,.018,.54);
  for (let i=0;i<6;i++) shrub(-5+i*.39,.25,1.94,.294,true);
  box('stone:#b1a99e',-3.68,0,-.17,2.7,.32,.72);
  for (let i=0;i<4;i++) shrub(-4.65+i*.65,.31,-.17,.423);
  for (const x of [1.84,4.59,5.46,6.33]) {
    const y=x<2?slope(1.47):-.35;
    b.lathe('stone:#975641',x,1.47,y,[[.16,0],[.21,.239],[.23,.245],[.23,.293],[.195,.296]],12);
    shrub(x,y+.27,1.47,.327);
  }
  for (const x of [4.1,5.05,6]) {
    rod(silver,[x,-.35,2.02],[x,7.44,2.02],.068,.039,10);
    b.disc(steel,x,2.02,-.35,.139,.139,.142,12);
    const hem=i=>[x+.033*i,3.87-.05*i+.12*wave(i),2.02+.061*Math.sin(i*1.6)];
    for (let i=0;i<6;i++) b.quad(x===5.05?'fabric:#394578':'fabric:#bfa653',hem(i),hem(i+1),[x+.02,7.31,2.02+i*.01],[x,7.31,2.01+i*.01]);
  }

  // Shallow slice through the entrance and the illuminated gallery beyond the sliders.
  box('stone:#464958',0,-.36,-4.65,17.5,.35,4.5);
  box('plaster:#55546a',0,0,-6.93,17.5,6.7,.12);
  for (const s of [-1,1]) {
    box('stone:#baa690',s*1.54,0,-4.64,.15,3.11,4.46);
    for (let i=0;i<5;i++) {
      b.disc(warm,s*.75,-2.81-i*.87,2.943,.1,.1,.04);
      box('metal:#a1aabe',s*1.46,0,-2.81-i*.87,.05,2.96,.053);
    }
    box(s<0?'#142536':'glow:#bcb0d8',s*1.56,0,-2.35,1.23,2.35,.09);
    for (const h of [0,2.13]) box(silver,s*.46,h,-2.27,.91,h?.22:.083,.077);
    for (const x of [.03,.91]) box(steel,s*x,.08,-2.27,.048,2.06,.062);
    box('glass:#7894a8',s*.46,.08,-2.293,.85,2.05,.012);
    for (let j=0;j<5;j++) box('metal:#635e72',s*2.43,j*.47,-2.35,.504,.462,.17);
  }
  box('plaster:#d2be9e',0,2.98,-4.6,3,.12,4.48);
  box(steel,0,0,-2.25,1.94,.024,.23);
  b.lathe('metal:#c7d0f0',1.79,-2.293,.32,[[.137,0],[.157,.88],[.112,.96],[.104,1.17]],12,.21);
  for (let i=0;i<8;i++) box('#685f81',1.3,.57+i*.113,-2.293,.38+.13*wave(i),.022,.009);
  sign(1.56,1.95,-2.266,1.08,.41,'کاپریس','','transparent','#353453');
  b.ball('#456638',-1.85,1.54,-2.304,.186,.111,.032,10);
  for (let i=0;i<4;i++) box('#977c64',-1.51,.64+i*.065,-2.293,.6+.18*wave(i),.008,.012);
  box('metal:#899ab4',0,2.35,-2.31,4.42,1.27,.24);
  box('glow:#ded4bf',0,2.46,-2.17,4.18,1.02,.068);
  for (const s of [-1,1]) box('metal:#375583',s*1.92,2.46,-2.121,.335,1.02,.036);
  for (let i=0;i<=8;i++) box(steel,0,2.46+i*.126,-2.092,4.19,.014,.022);
  sign(.72,2.98,-2.063,1.84,.62,'رستوران','','transparent','#1e3055');
  for (const s of [-1,1]) rod('#755837',[s*.126,2.59,-2.065],[0,3.31,-2.065],.029,.008);

  // Carpet behind the right-hand window: stacked borders and small repeating lozenges.
  box('stone:#5b657a',5.715,-.35,-2.39,6.07,.79,.19);
  box('glow:#e3c194',5.715,2.7,-2.38,6.07,.92,.19);
  sign(4.87,3.13,-2.24,4.23,.72,'فرش ابریشم','','transparent','#af253a');
  for (const x of [3.55,6.56]) {
    box('fabric:#713534',x,.45,-2.94,1.49,2.23,.06);
    box('fabric:#c48b5d',x,.53,-2.901,1.35,2.07,.024);
    box('fabric:#573c3a',x,.58,-2.884,1.24,1.97,.018);
    for (let j=0;j<11;j++) for (let i=-3;i<=3;i++) {
      const u=x+i*.162,h=.69+j*.174;
      b.quad(j%2?'#b98b65':'#f0ca92',[u,h+.071,-2.87],[u+.062,h,-2.87],[u,h-.071,-2.87],[u-.062,h,-2.87]);
    }
    b.disc(warm,x,-2.61,2.638,.15,.15,.045);
  }
  box('glass:#7998a9',5.715,.44,-2.37,6.07,2.26,.018);
  for (const x of [2.72,4.39,5.85,7.39]) box(steel,x,.44,-2.35,.047,2.26,.08);
  box('metal:#192135',-5.715,0,-2.38,6.07,3.62,.17);
  for (let i=0;i<5;i++) box(steel,-2.74-i*1.29,0,-2.259,.053,3.62,.091);
  sign(-3.39,2.13,-2.251,1.14,.176,'','TARIK EDIZ','transparent','#e9dfce');

  box(trim,0,3.62,-2.49,17.5,1.46,1.26);
  for (let i=-7;i<7;i++) box('metal:#829cc6',i*1.25+.625,3.65,-1.84,1.237,1.4,.064);
  sign(2.11,4.15,-1.72,2.57,.745,'','Tandis','transparent','#fff4dc');
  sign(5.23,4.15,-1.72,1.96,.745,'','enter','transparent','#fff4dc');
  const curl=[[2.58,4.78],[2.77,4.65],[3.12,4.62],[3.79,4.8],[4.09,4.78],[4.23,4.61],[4.2,4.37],[3.99,4.12],[3.73,4.03],[3.55,4.09],[3.69,4.34],[3.89,4.45],[4.02,4.35]];
  curl.slice(1).forEach(([x,y],i)=>rod('glow:#e31e43',[...curl[i],-1.68],[x,y,-1.68],i<7?.058:.105,i<7?.062:.092,9));
  box('metal:#17273d',0,5.08,-3.39,17.5,1.65,.17);
  for (let i=-3;i<=3;i++) {
    b.ball(warm,i*2.49,6.19,-2.67,.132);
    box('glass:#345178',i*2.49,5.08,-2.05,2.48,1.61,.023);
  }
  box('metal:#7289a6',0,6.69,-2.66,17.5,.23,1.69);
}
