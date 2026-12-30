export const section = {
  title: 'Tirajeh II · Point-fixed glass over the main doors',
  fa: 'تیراژه ۲ · شیشهٔ اسپایدر بالای ورودی اصلی',
  photos: [
    // Balad, Tirajeh 2: poi_photo-283696 (straight on), -283700 (joints), -256961 (lighting)
    'https://cdn.balad.ir/crowd-images/all/original/6IQSwag0LcGhui-a3588d9cad6b45fe8acded72f60b1548.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/6IQSwag0LcGhui-a4f2412686ef4f82b581ffa0bd98a309.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/6IQSwag0LcGhui-5d4d6ccb6e284ee69c263f03767067a9.heic'
  ],
  observed: 'A shallow silver head spans the doors below a clear transom. Four-point fixings cross the glass joints in front of pale box beams. Ladder-like side frames, three broad steps, a rail to the right and black lanterns flank the approach.',
  estimated: 'A separate projecting canopy is not clear in the photos; the study concentrates on the glazed door head. Dimensions scaled from the doors, recess, back stays, sliding mechanism and paving courses estimated. The lit lobby is abbreviated and the temporary car banner omitted.',
  camera: [2.65, 1.65, 8.7], target: [0.64, 2.97, 0]
};

export function draw(b, sign) {
  const ice = 'metal:#c3d6d4', steel = 'metal:#859598', silver = 'metal:#e4e6df';
  const seal = 'metal:#31434a', iron = 'metal:#252b2c', dark = '#1c252b', lamp = 'glow:#fff1cf';
  const stone = 'stone:#d5c9b8', edge = 'stone:#eee2d0', sides = [-1, 1];
  const box = (...a) => b.box(...a);
  const face = (k, x, y, z, w, h) => b.quad(k, [x-w/2,y,z], [x+w/2,y,z], [x+w/2,y+h,z], [x-w/2,y+h,z]);

  // The forecourt's scalloped cobble courses and a shallow flight of sawn stone.
  box('stone:#b9b3a8', 0,-.14,6, 24,.14,12);
  const pavers = ['stone:#d0c9bd','stone:#c1bdb4','stone:#c9c4bd','stone:#b9ada1'];
  for (let j = 0; j < 26; j++) for (let i = -36; i < 36; i++) {
    const p = (a, d) => [a*.26,.002,2.91+j*.22+.28*(1-Math.cos(a*Math.PI/6))+d];
    const k = j%12 === 3 ? 'stone:#ab8c7c' : pavers[(i*i + j*7 + i*j + 1000)%4];
    b.quad(k,p(i,0),p(i,.211),p(i+.972,.211),p(i+.972,0));
  }
  box('stone:#9a9185', 0,.005,-2.36, 21,.438,8.72);
  for (let j = 0; j < 3; j++) {
    const z = 2.92-j*.36, y = j*.15;
    box('stone:#918575', 0,y,z-.19, 15,.13,.38);
    box('stone:#695f57', 0,y+.092,z, 15,.025,.02);
    box(edge, 0,y+.116,z-.166, 15,.032,.388);
    for (let i = -7; i <= 7; i++) b.floor(stone,i,z-.17,.995,.38,y+.15);
  }
  for (let i = -10; i <= 10; i++) for (let j = 0; j < 4; j++)
    b.floor((i+j)%3 ? stone : edge, i,1.56-.6*j,.994,.594,.45);
  b.floor('stone:#b4a999', 0,-3.78,21,5.87,.45);
  b.floor('#545453', 0,-.01,7.99,.85,.458);
  for (let j=0; j<12; j++) b.floor(iron, 0,.374-j*.052,7.91,.014,.461);

  // Lit depth seen through the outer skin; keep the heavy cross frame behind the glass.
  box('plaster:#35444d',0,.45,-6.69,21,10,.16);
  box('plaster:#527384',0,5.1,-6.58,20.9,5.31,.04);
  box('plaster:#d5d5c9',0,10.42,-3.41,21,.14,6.72);
  box('plaster:#c6c7b9',0,4.52,-5.37,20.9,.65,2.43);
  box('wood:#594940',0,4.46,-5.38,20.9,.06,2.45);
  box(iron,0,5.16,-4.24,21,.085,.12);
  box(steel,0,6.21,-4.24,21,.055,.06);
  for (let i=-7; i<=7; i++) {
    face('glass:#69969d', i*1.4,5.24,-4.24,1.38,.97);
    box(steel,i*1.4,5.21,-4.26,.033,1,.05);
    box(lamp,i*1.4,4.437,-4.91,.26,.025,.27);
    box('wood:#524337',i*1.4,1,-6.48,.065,3.23,.14);
  }
  for (const s of sides) {
    box('wood:#85543e',10.48*s,.45,-3.34,.14,9.98,6.62);
    box('plaster:#bfbeb1',4.34*s,.45,-4.4,.51,9.98,.51);
    box('wood:#584639',4.34*s,.45,-4.4,.54,3.98,.54);
    box(ice,6*s,.45,-.66,.58,9.97,.59);
    box(steel,6*s,.45,-.65,.607,.15,.61);
    for (const y of [1.73,3.06,4.35,6.43,7.78,9.11]) box(steel,6*s,y,-.36,.584,.016,.018);
    for (const z of [-1.6,-3.73]) for (const x of [2,6.8]) {
      box(steel,x*s,7.54,z,.023,2.89,.023);
      box(silver,x*s,7.49,z,.94,.06,.94);
      box(lamp,x*s,7.47,z,.88,.025,.88);
    }
  }
  for (const y of [5.26,10.08]) {
    box(ice,0,y-.33,-.655,21,.66,.59);
    box(steel,0,y-.348,-.644,21,.024,.62);
    box(silver,0,y+.285,-.354,21,.03,.021);
    for (const s of sides) box(ice,6*s,y-.325,-3.66,.57,.65,5.53);
  }

  // The central head runs from jamb to jamb, just inside the plane of the glazing.
  box(seal,0,2.854,-.365,11.44,.465,.615);
  for (let i=-4; i<4; i++) box(ice,(i+.5)*1.425,2.89,-.075,1.413,.42,.093);
  box(silver,0,2.862,-.055,11.5,.034,.105);
  box(dark,0,2.79,-.425,8.05,.08,.28);
  box(steel,0,2.756,-.353,5.47,.1,.18);
  box(iron,0,2.76,-.239,.34,.087,.064);
  box('glass:#396379',0,2.773,-.2,.26,.05,.024);
  for (const s of sides) {
    for (const x of [4,4.85,5.68]) box(silver,s*x,.45,-.23,.078,2.41,.138);
    face('glass:#6d9199',s*4.85,.46,-.24,1.69,2.37);
    for (let i=0; i<=4; i++) box(silver,s*4.85,.478+i*.548,-.223,1.68,.06,.14);
    box(seal,s*5.7,.45,-.141,.089,2.414,.22);
    for (let i=0; i<3; i++) {
      const x = s*(i+.5)*1.32, z = i ? -.475 : -.356;
      face('glass:#7094a1',x,.498,z,1.32,2.29);
      for (const a of sides) box(i === 2 ? steel : silver,x+a*.645,.477,z,.03,2.315,.063);
      for (const y of [.476,2.687]) box(steel,x,y,z,1.32,.08,.073);
      face('glass:#4a92b1',x,1.475,z+.01,1.29,.092);
      face(ice,x,1.567,z+.011,1.29,.008);
    }
  }
  for (const z of [-.54,-.434,-.31]) box(silver,0,.461,z,8.03,.014,.029);

  // Point-supported lights. Twin vertical ties hold the hubs back from the panes.
  const levels = [.45,3.1,5.26,7.76,10.07];
  for (let i=-7; i<=7; i++) {
    const a = Math.max(-10.5,1.5*i-.75), c = Math.min(10.5,1.5*i+.75);
    for (let j=0; j<4; j++) {
      if (!j && Math.abs(i)<4) continue;
      const x = !j && i===4 ? 6 : a, u = !j && i===-4 ? -6 : c;
      const tint = j>=2 ? 'glass:#79acbf' : 'glass:#84b1b8';
      face(tint,(x+u)/2,levels[j],0,u-x,levels[j+1]-levels[j]);
      face(seal,(x+u)/2,levels[j+1]-.008,.005,u-x,.016);
    }
  }
  for (let i=-7; i<7; i++) {
    const x = (i+.5)*1.5, wing = Math.abs(x)>6, bottom = wing ? .45 : 3.1;
    face(seal,x,bottom,.005,.015,10.08-bottom);
    for (const z of [-.16,-.32]) b.rod(steel,[x,bottom,z],[x,10.1,z],.012,.012,5);
    for (const y of [3.1,5.26,7.76]) {
      b.rod(seal,[x,y,-.39],[x,y,-.106],.039,.052,8);
      if (y<7) b.rod(steel,[x,y,-.16],[x,y+2.49,-.32],.009,.009,5);
      for (const a of sides) for (const d of sides) {
        if (!wing && y===3.1 && d<0) continue;
        const u=x+a*.122, v=y+d*.122;
        b.rod(steel,[x,y,-.132],[u,v,-.04],.026,.018,6);
        b.rod(seal,[u,v,-.061],[u,v,.011],.037,.04,7);
        b.rod(silver,[u,v,.011],[u,v,.027],.036,.032,7);
        b.rod(ice,[u,v,.027],[u,v,.033],.032,.002,7);
      }
    }
  }

  // Stainless approach rail and the two closest tapered iron lanterns.
  for (let i=0; i<6; i++) {
    const x=6.12+i*.82, y=1.38-.047*i;
    b.disc(steel,x,1.48,.45,.074,.074,.033,10);
    b.rod(steel,[x,.48,1.48],[x,y,1.48],.025);
  }
  for (const h of [0,.28,.56]) b.rod(silver,[6.12,1.38-h,1.48],[10.22,1.145-h,1.48],h?.014:.036);
  for (const s of sides) {
    const x=s*7.82, z=3.35;
    b.lathe(iron,x,z,0,[[.2,0],[.2,.07],[.159,.11],[.136,.38],[.065,.51],[.04,2.57],[.104,2.66],[.099,2.71]],12);
    b.lathe('glass:#e2c89b',x,z,2.7,[[.099,0],[.185,.369]],6);
    b.lathe(iron,x,z,3.06,[[.209,0],[.209,.033],[.09,.115],[.032,.128],[.002,.224]],6);
    b.ball(lamp,x,2.877,z,.052,.09,.052,7);
    for (let i=0; i<6; i++) {
      const p=(r,h)=>[x+r*Math.cos(i*Math.PI/3),h,z+r*Math.sin(i*Math.PI/3)];
      b.rod(iron,p(.101,2.697),p(.19,3.068),.012,.013,5);
    }
  }
}
