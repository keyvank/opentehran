// Balad, مگا مال اکباتان, gallery 5vKUOvvLsgGUNM, poi_photo-3763653.
export const section = {
  title: 'Mega Mall boulevard · planted divider and frontage lane',
  fa: 'بلوار مگامال اکباتان · رفیوژ سبز و مسیر کندرو',
  photos: ['https://cdn.balad.ir/crowd-images/all/original/40a7be210aea40f2b81f10168e6a4df2-image_pickera2761886-8c76-449e-a07b-0846f2d275f5.jpg'],
  observed: 'A dashed lane runs past a pale divider with flowering shrubs and green-and-white kerbs. Beyond it are parked cars, paired lamp heads, small roadside signs and scaffolding against a dark vertical window. Five picture bays overhang the two long openings on the left.',
  estimated: 'The view follows the scaffolded phase in the photo. Widths, shrub spacing and heights are scaled from the cars. The side returns are shortened; car shapes, sign symbols and poster colours are approximations. Lettering is illegible.',
  camera: [18.8, 4.2, 13.4], target: [0, 8.5, -5.7]
};

export function draw(b) {
  const box = (...args) => b.box(...args), rod = (...args) => b.rod(...args);
  const steel = 'metal:#abb0b4', iron = 'metal:#51555a', rim = 'metal:#d8dce2';
  const clay = 'metal:#d58d54', umber = 'metal:#9d603d', ivory = 'stone:#ede7d9';
  const dark = '#252934', ink = '#171a20', white = '#ecece4', red = '#b83349';
  // The carriageway, gravel island, service lane and raised forecourt.
  box('concrete:#5e6069', -14, -.25, 4, 84, .25, 24);
  box('concrete:#74747a', -14, -.06, -2.25, 84, .067, 5.86);
  box('stone:#d2cbb9', -14, 0, 2, 84, .177, 2.64);
  box('concrete:#b1aca4', -14, -.16, -10.61, 84, .32, 10.96);
  for (let i = 0; i < 70; i++) {
    const x = -55.4 + i * 1.2;
    for (const z of [-5.16, .69, 3.31]) {
      box(i % 2 ? 'concrete:#71ab89' : 'concrete:#edeae2', x, .008, z, 1.191, .201, .205);
    }
    b.floor('stone:#d6d1c6', x, -7.02, 1.184, 3.48, .17);
    if (i % 5 === 1) b.floor(white, x, 6.93, 2.57, .146, .012);
  }
  for (const z of [-4.94, .46, 3.55]) b.floor('#a19e9a', -14, z, 84, .23, .011);
  b.floor(white, -14, 3.76, 84, .095, .013);

  // Sparse, many-stemmed shrubs; folded sprays and a few bright tips break the outline.
  let seed = 51;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const leaves = ['#435733', '#5a6c38', '#76894d', '#93a65b', '#a8b86a'];
  function shrub(x, z, s, small) {
    b.disc('#aba58c', x - .21*s, z - .12*s, .178, .78*s, .52*s, .006, 9);
    b.disc('stone:#817158', x, z, .185, .48*s, .41*s, .008, 8);
    const n = small ? 3 : 6;
    for (let k = 0; k < n; k++) {
      const a = k * 6.28 / n + rand() * .55, h = s * (.7 + .56 * rand());
      const u = x + s * .36*Math.cos(a), v = z + s * .36*Math.sin(a);
      rod('wood:#70553c', [x, .19, z], [u, .24+h, v], .036*s, .012*s, 4);
      b.lathe(leaves[k%3], u, v, h-.08*s, [[.025*s,0],[.23*s,.43*s],[.18*s,.68*s],[.01*s,.79*s]], 5);
      for (let j = 0; j < (small ? 6 : 14); j++) {
        const t = j*2.4, dx = s*Math.cos(t), dz = s*Math.sin(t), y = h + (.08+rand()*.45)*s;
        const p = (r, w, l) => [u+r*dx-w*dz, y+l*s, v+r*dz+w*dx];
        b.quad(j === 0 && k%2 ? '#f6f0cd' : leaves[1+Math.floor(rand()*4)],
          p(.12,0,0), p(.26,.08,.08), p(.35,0,.19), p(.27,-.071,.11));
      }
    }
  }
  for (let x = -50; x <= 22; x += 5.5) shrub(x, 2.17 + .32*rand(), .72 + .26*rand(), false);
  for (let x = -46; x < 24; x += 3.1) if (x < -6 || x > 4) shrub(x, -5.84, .48+.18*rand(), true);

  // Galvanised standards with back-to-back luminaires; small roadside plates below.
  for (const x of [-38.4, -5.9]) {
    b.lathe(steel, x, -6.1, .17, [[.22,0],[.22,.19],[.13,.37],[.11,1],[.064,10.48]], 9);
    for (const d of [-1, 1]) {
      rod(iron, [x,10.51,-6.1], [x+.48*d,10.85,-6.1], .05);
      b.disc(iron, x+.56*d, -6.1, 10.75, .41, .256, .19, 10);
      b.disc('glow:#fff3ce', x+.56*d, -6.1, 10.71, .32, .21, .044, 10);
      b.disc(steel, x+.56*d, -6.1, 10.94, .31, .196, .048, 10);
    }
  }
  for (const x of [-31, -13.6, 6.9]) {
    const y = x < 0 ? 2.83 : 3.28;
    rod(iron, [x,.17,-5.43], [x,y+.19,-5.43], .036);
    box(white, x, y-.49, -5.37, .59, .8, .048);
    if (x < 0) {
      b.ball(red, x,y,-5.338, .235,.235,.018, 12);
      b.ball('#384b71', x,y,-5.32, .18,.18,.01, 12);
      rod(red, [x-.14,y+.14,-5.3], [x+.14,y-.14,-5.3], .024);
    } else {
      box('#37627a', x, y-.15, -5.33, .29,.25,.04);
      box(white, x, y-.89, -5.37, .59,.33,.045);
    }
  }

  // Three cars facing down the frontage lane. Profile rings run nose to tail.
  for (const [x, paint, hatch] of [[-25.3,'metal:#f7f6f3',true],[-19.8,'metal:#dbdbda',false],[-13.7,'metal:#5d5c62',false]]) {
    const z = -3.76;
    b.floor('#43454b', x-.12,z, 4.24,1.93,.017);
    box(paint,x-.07,.26,z,4.03,.52,1.68);
    box(ink,x-.07,.225,z,4.06,.105,1.71);
    const rings = [[-2.09,.77,.71],[-1.28,.82,.86],[-.55,.65,1.39],[.67,.66,1.43],
      [hatch ? 1.83 : 1.47,.8,.91],[1.945,.79,.78]];
    const pt = (i,d) => [x+rings[i][0], rings[i][2], z+d*rings[i][1]];
    for (let i = 0; i < 5; i++) {
      b.quad(i%2 ? '#364353' : paint, pt(i,-1),pt(i,1),pt(i+1,1),pt(i+1,-1));
      for (const d of [-1,1]) {
        const sill = j => [pt(j,d)[0],.74,z+.837*d];
        b.quad(i===0 || i===4 ? paint : '#293443', sill(i),sill(i+1),pt(i+1,d),pt(i,d));
        if (i > 0) rod(paint, sill(i),pt(i,d), .037,.042,4);
      }
    }
    for (const d of [-1,1]) {
      rod(ink,[x+.06,.74,z+.84*d],[x+.06,1.42,z+.66*d],.04,.04,4);
      box(paint,x-.95,.817,z+d*.874,.233,.118,.165);
      box(red,x+1.958,.54,z+d*.57,.049,.18,.41);
      box('#ffedc5',x-2.091,.52,z+d*.56,.045,.147,.38);
      for (const u of [x-1.3,x+1.22]) {
        const hub = q => [u,.309,z+d*q];
        rod(ink,hub(.66),hub(.9),.306,.306,12);
        rod(ink,hub(.9),hub(.91),.306,.195,12);
        rod(steel,hub(.91),hub(.94),.192,.001,10);
      }
    }
    box(white,x+1.966,.505,z,.039,.114,.51);
  }

  // Low pale horizontal band at the vanishing end of the road.
  box('concrete:#c9bda4',-47,3.8,-12.1,19,1.14,5.6);
  box('concrete:#e2d9c9',-47,4.94,-12.1,19,.32,5.74);
  for (let x=-55; x<-39; x+=5.5) box('concrete:#aa9e8e',x,.15,-11.2,.98,3.65,1.95);
  // Recessed strips, folded bronze picture fascia and silver projecting ribs.
  box('plaster:#bcc0c9', -13.2,0,-16,49.6,17.6,12.4);
  box('stone:#98785e', -24.4,.15,-9.54,27.2,2.77,1.91);
  box('#292323', -24.4,2.86,-9.53,27.2,7.36,1.34);
  for (let x=-37.7; x < -11; x+=2.6) box(iron,x,.18,-8.54,.103,9.25,.25);
  for (const [y,h] of [[2.24,1.32],[5.98,.8],[9.14,1.51]]) {
    box(clay,-24.4,y,-8.93,27.2,h,1.69);
    box(umber,-24.4,y-.09,-8.91,27.2,.09,1.68);
  }
  box(clay,-11.57,2.33,-8.85,1.57,8.32,1.74);
  box(dark,-11.59,4.01,-7.97,.45,3.06,.05);
  box(iron,-14.79,3.48,-8.08,4.86,5.73,.19);
  for(let i=0;i<3;i++) for(let j=0;j<4;j++) box(ivory,-16.39+i*1.6,3.59+j*1.38,-7.95,1.55,1.33,.15);
  box(clay,-21.5,12.4,-9.42,33,6.12,2.01);
  box(rim,-21.5,18.52,-9.38,33,.52,2.08);
  const posters = ['#545149','#aa8d8a','#173658','#665168','#705442'];
  for (let i=0; i<=5; i++) {
    const x=-38+i*6.6;
    box(steel,x,12.37,-9.19,.47,6.69,2.18);
    for(const [w,k] of [[.47,steel],[6.13,clay]]) {
      if(i===5 && k===clay) continue;
      const l=x+(k===clay ? .235 : -.235), r=l+w, z=k===clay ? -8.42 : -8.1;
      b.quad(k,[l,12.4,z],[r,12.4,z],[r,11.58,z-.83],[l,11.58,z-.83]);
    }
    if(i===5) break;
    box(ink,x+3.3,13.43,-8.392,6.02,3.83,.08);
    box(posters[i],x+3.3,13.62,-8.339,5.75,3.42,.04);
    for(let j=0;j<4;j++) {
      const u=x+1.27+j*1.36, h=14.75+rand()*1.23;
      b.quad([dark,'#d9b299','#a75c50',ivory][(i+j)%4],[u-.56,13.87,-8.31],[u+.59,13.87,-8.31],
        [u+.49,h,-8.31],[u-.34,h+.12,-8.31]);
      b.ball(j%2 ? '#f3c4a4' : '#ab765e',u,h+.29,-8.3,.28,.36,.027,6);
    }
  }

  // Tall glazed strip behind the temporary scaffold and blue bins.
  box(rim,-1.23,.16,-9.06,7.75,19.35,1.51);
  box(dark,-1.45,.17,-8.24,5.8,17.31,.27);
  box('glass:#665e5a',-1.45,3.27,-8.089,5.8,14.17,.019);
  for(let i=0;i<=6;i++) box(iron,-4.32+i*.96,.17,-8.072,.053,17.29,.093);
  for(let j=1;j<=6;j++) box(iron,-1.45,j*2.46,-8.043,5.8,.062,.1);
  box(steel,-1.45,2.63,-7.68,6.02,.62,1.06);
  for(let i=0;i<=8;i++) {
    const x=-9.85+1.39*i, h=i<4?9:15;
    rod(iron,[x,.17,-6.88],[x,h,-6.88],.033,.033,5);
    if(i===8) break;
    for(let y=.44;y<h;y+=1.75) {
      rod(steel,[x,y,-6.86],[x+1.39,y,-6.86],.026,.026,4);
      if(i%2 && y<h-1.75) rod(steel,[x,y,-6.83],[x+1.39,y+1.75,-6.83],.026,.026,4);
    }
  }
  for(const x of [.72,2.14]) {
    box('metal:#2c78a9',x,.18,-6.21,1.26,.87,1.04);
    box('metal:#438ec3',x,1.05,-6.21,1.34,.1,1.16);
  }

  // Five courses of pale square panels turn the corner into the louvred wing.
  box('concrete:#97938d',7.23,.16,-11.26,8.76,3.16,5.48);
  box(steel,7.23,3.29,-11.33,8.76,14.2,5.33);
  box(clay,8.17,3.05,-11.03,7.12,12.02,5.65);
  box(iron,8.57,4,-10.97,6.4,10.36,5.66);
  for(let j=0;j<5;j++) for(let i=0;i<3;i++) {
    box(ivory,6.47+i*2.13,4.06+j*2.06,-8.09,2.075,2,.14);
    box(ivory,11.81,4.06+j*2.06,-9.09-i*1.87,.14,2,1.81);
  }
  box(clay,19.01,0,-18.48,14.8,16.3,9.6);
  for(const [y,h] of [[3,9.2],[13.17,1.9]]) box(dark,19.39,y,-13.64,13.2,h,.17);
  for(let y=3.12;y<12.2;y+=.23) box(steel,19.46,y,-13.45,11.83,.091,.31);
}
