// Visual references: Kasir, Kouroshcineplex 3 and 2, 17 August 2016, Wikimedia Commons
// (https://creativecommons.org/licenses/by-sa/4.0/). Original geometry; no photo textures.
export const section = {
  title: 'Screen doors 8 and 7 · Shahrzad and Alborz',
  fa: 'ورودی سالن‌های ۸ و ۷ · شهرزاد و البرز',
  photos: [
    'https://commons.wikimedia.org/wiki/File:Kouroshcineplex_3.jpg',
    'https://commons.wikimedia.org/wiki/File:Kouroshcineplex_2.jpg'
  ],
  observed: 'On level 6, two dark recessed doors sit below monitors. Bright metal 8 and 7 mark diagonal red panels beside Persian cinema histories under glass. Projecting red blocks turn amber and orange along the gallery. The atrium rail has forked steel fittings.',
  estimated: '2016 arrangement. Door height, recess depth, hardware and gallery width are estimated. The face-on view of screens 9 and 10 helps resolve the trims and lights. Poster art, small print and video are abstracted.',
  camera: [1.4, 1.65, 6.53], target: [.57, 1.65, 0]
};

export function draw(b, sign) {
  const box = (...args) => b.box(...args);
  const flat = (k,x,y,z,w,h) => b.quad(k,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  const steel = 'metal:#cbd1d1', ink = '#201f26', wall = 'plaster:#48515b', recess = 'plaster:#28323c';
  const white = 'glow:#fff8df', cherry = 'metal:#981f32', silver = 'metal:#949ca4';
  const sides = [-1,1];
  const ring = (k,x,y,z,w,h,r) => {
    const point = a => [x+w*Math.cos(a),y+h*Math.sin(a),z];
    for (let i=0; i<16; i++) b.rod(k,point(i*Math.PI/8),point((i+1)*Math.PI/8),r,r,6);
  };
  function light(x,y,z,r) {
    b.disc(ink,x,z,y-.012,r,r,.015);
    b.disc(white,x,z,y-.016,r*.78,r*.78,.006);
  }

  // Pale gallery flags, charcoal sill strip, deeper shadow in each sound lock.
  box('concrete:#aea9a2',0,-.17,1.63,15.84,.163,5.86);
  for (let i=0; i<26; i++) for (let j=0; j<6; j++)
    b.floor((i+j)%3 ? 'stone:#e4e1d6' : 'stone:#dedcd2',(i-12.5)*.608,.94+j*.656,.605,.652,0);
  b.floor('stone:#48484b',0,-.34,15.84,1.90,0);
  box(wall,0,2.30,-.65,15.84,1.2,1.3);
  for (const [x,w] of [[0,1.32],[-5.28,5.28],[5.28,5.28]]) {
    box(wall,x,0,-.65,w,2.30,1.3);
    box(silver,x,0,.012,w,.089,.028);
    box(steel,x,.014,.028,w,.016,.009);
    b.floor('#36353a',x,.056,w,.112,.002);
  }

  for (const s of sides) {
    const bay = s*1.65, door = bay-.085;
    box(recess,bay,0,-1.18,1.98,2.30,.24);
    box('#20232b',bay,2.27,-.53,1.98,.03,1.06);
    b.floor('stone:#303136',bay,-.49,1.98,1.15,.003);
    b.floor('#222127',bay,-.93,1.98,.26,.004);
    for (const j of sides) {
      box(recess,bay+j*.982,0,-.53,.016,2.27,1.06);
      box(silver,bay+j*.964,0,-.53,.021,.078,1.06);
      box(silver,(door+bay)/2+j*.742,0,-1.045,.436+j*.085,.078,.032);
      light(bay+j*.56,2.27,-.5,.054);
    }
    // Both hinge lines are on the left in the oblique photograph.
    box('#13151c',door,0,-1.024,1.048,2.162,.08);
    box('wood:#462d2c',door,.016,-.958,.928,2.082,.071);
    for (const j of sides) box('metal:#25232a',door+j*.498,0,-.953,.053,2.15,.09);
    box(ink,door,2.104,-.953,.947,.046,.09);
    box(steel,door,.006,-.961,.96,.01,.15);
    for (const h of [.21,1.58,1.88]) b.disc(steel,door-.469,-.909,h,.011,.011,.123,8);
    box(silver,door+.37,.95,-.913,.069,.126,.024);
    b.rod(steel,[door+.37,1.03,-.909],[door+.37,1.03,-.857],.016);
    b.rod(steel,[door+.37,1.03,-.857],[door+.263,1.03,-.857],.011);
    flat(ink,door+.37,.977,-.899,.01,.02);
    if (s>0) for (const [y,w,h] of [[1.63,.365,.255],[1.405,.285,.192]]) {
      flat('#eee6d4',2.313,y,-1.055,w,h);
      flat(cherry,2.313+w*.4,y+h-.046,-1.051,.023,.023);
      for (let i=0;i<4;i++) flat('#716668',2.313,y+.036+i*.031,-1.05,w*(.71+i*.034),.006);
    }
    box('metal:#343338',s*.563,.46,.033,.179,1.73,.072);
    box(cherry,s*.563,1.361,.079,.119,.135,.026);
    box('#f9f1d8',s*.563,1.38,.096,.112,.114,.019);
    flat('#c0bbae',s*.563,1.4,.109,.074,.073);
    b.quad(cherry,[s*.679,2.19,0],[s*.679,2.19,-.49],[s*.679,2.08,-.49],[s*.679,.57,0]);

    // Smoked plaques, diagonal enamel inserts and three-dimensional polished numbers.
    const name = s*3.17, n = s*4.16;
    box('#262326',s*3.59,.43,.045,1.72,1.72,.09);
    box(cherry,s*4.04,2.06,.107,.82,.09,.034);
    b.quad(cherry,[s*3.63,2.06,.124],[s*4.45,2.06,.124],[s*4.45,.79,.124],[s*4.36,.79,.124]);
    b.quad('#511926',[s*3.63,2.06,.09],[s*3.63,2.06,.124],[s*4.36,.79,.124],[s*4.36,.79,.09]);
    b.quad('#641c2a',[s*4.45,.79,.09],[s*4.45,.79,.124],[s*4.45,2.06,.124],[s*4.45,2.06,.09]);
    for (const [k,z,r] of [[steel,.149,.023],['glow:#fff3ec',.17,.005]]) {
      if (s<0) {
        ring(k,n,1.924,z,.073,.078,r);
        ring(k,n,1.754,z,.089,.092,r);
      } else {
        b.rod(k,[n-.103,2,z],[n+.106,2,z],r,r,10);
        b.rod(k,[n+.086,2,z],[n-.063,1.66,z],r,r,10);
      }
    }
    flat('#ead7c3',name,.748,.098,.492,.784);
    for (let i=0;i<17;i++) flat('#b4a094',name,.928+.034*i,.102,.41-(i%4)*.009,.008);
    for (let i=0;i<12;i++) flat(i%2 ? '#8a7970' : '#a5998a',name+(i-5.5)*.041,.748,.104,.041,.07+(s<0 ? i*.012 : (i*7%5)*.014));
    flat('glass:#c7d7dc',name,.704,.113,.601,1.336);
    for (const dx of sides) for (const y of [.746,1.991])
      b.rod(steel,[name+dx*.258,y,.091],[name+dx*.258,y,.13],.018,.018,10);
    sign(name,1.681,.118,.537,.094,s<0 ? 'سینما تئاتر شهرزاد' : 'سینما تئاتر البرز','','transparent','#fff8ee');

    // Left monitor dark; cool-toned trailer in the right one.
    const screen = s*1.67;
    box(ink,screen,2.384,.068,1.06,.616,.138);
    flat('#c8c6c2',screen,2.406,.14,1.023,.565);
    flat(s<0 ? '#141520' : 'glow:#607488',screen-.064,2.494,.144,.891,.475);
    if (s>0) {
      for (let i=0;i<12;i++) flat(i%2 ? '#394962' : '#445266',screen-.47+.071*i,2.495,.146,.071,.083+.035*(i*3%5));
      flat('#242638',screen-.27,2.495,.148,.306,.16);
      b.ball('#263141',screen-.262,2.71,.15,.087,.107,.005);
    }
    flat(cherry,screen+.435,2.847,.146,.056,.055);
    flat('#e6a034',screen-.45,2.411,.145,.112,.057);
  }

  // The upper row bridges the two recesses. The lower rows stop for the fire cabinet.
  for (const s of sides) for (let i=0;i<9;i++) {
    const x = s*(.44+.88*i), k = i<7 ? 'fabric:#a62a37' : (i===7)===(s>0) ? 'fabric:#ec9f24' : 'fabric:#dc4d24';
    for (const y of [.186,1.232,2.316]) {
      if (y<2.3 ? i<5 || (s>0 && i===7) : i===1 || i===2) continue;
      const h = y>2.3 ? .718 : .91;
      box('#29232b',x,y-.027,.03,.786,h+.03,.064);
      box(k,x,y,.169,.749,h,.27);
    }
  }
  box('#6e1d2b',6.6,.43,.039,.615,1.55,.084);
  for (const y of [.45,1.214]) {
    box('metal:#bc2232',6.6,y,.084,.587,.75,.029);
    box(ink,6.351,y+.37,.098,.032,.016,.021);
  }
  flat('#fff9ec',6.562,1.53,.102,.028,.14);
  for (const y of [1.593,1.649]) flat('#fff9ec',6.611,y,.102,.071,.021);
  flat('#d2cac1',6.6,.76,.101,.21,.286);
  flat(cherry,6.6,.811,.105,.17,.041);

  // Floor-standing graphic at the right: cropped spectacles and a torn white diagonal.
  box(ink,5.144,0,.45,.975,.049,.297);
  box('#bcaeaa',5.144,.049,.45,.956,1.9,.033);
  for (const s of sides) {
    ring(ink,5.144+s*.237,1.6,.478,.217,.177,.019);
    b.ball('#494048',5.144+s*.219,1.658,.476,.061,.053,.008);
  }
  box(ink,5.144,1.651,.48,.12,.031,.023);
  b.quad('#e3e3da',[4.666,.34,.503],[5.622,.34,.503],[5.622,1.248,.503],[4.666,1.054,.503]);
  b.quad('#e3e3da',[5.154,1.09,.508],[5.524,1.09,.508],[4.885,1.583,.508],[4.858,1.583,.508]);
  sign(5.144,.636,.513,.398,.252,'دختر','','transparent','#63616a');
  for (let i=0;i<9;i++) for (const s of sides) flat('#989493',5.144+s*.306,.453+.021*i,.506,.214,.005);
  // Two narrow roll-ups against the opposite run of coloured panels.
  for (const x of [-5.73,-6.76]) {
    box(silver,x,0,.49,.898,.074,.204);
    box(x<-6 ? '#3d9876' : '#992234',x,.074,.49,.84,2.095,.019);
    flat(x<-6 ? '#e5c942' : '#64829f',x,.074,.502,.84,.91);
  }
  b.ball('#478bc4',-6.546,1.612,.509,.20,.485,.01);
  b.ball('#402832',-5.73,1.169,.51,.177,.195,.01);
  sign(-5.73,1.767,.51,.748,.25,'من فقط عاشق اینم','','transparent','#fff9f0');

  // Track, red fascia, white stepped soffit and the cross-gallery direction blade.
  box('#632333',0,3.126,.434,15.84,.374,.88);
  for (let i=-6;i<6;i++) box('#ac3040',(i+.5)*1.32,3.146,.865,1.315,.35,.049);
  box(ink,0,3.094,.744,15.84,.034,.048);
  box('plaster:#f3eee6',0,3.50,2.636,15.84,.22,3.61);
  box('#dad8d4',0,3.451,3.43,15.84,.066,2.1);
  for (let i=-5;i<=5;i++) light(i*1.425,3.5,1.598,.106);
  for (const x of [-5.66,-2.36,0,2.36,5.66]) {
    b.rod(ink,[x,3.117,.741],[x,2.947,.655],.054,.065,12);
    b.rod(white,[x,2.951,.657],[x,2.939,.651],.048,.048,12);
  }
  for (const x of [-3.23,3.23]) for (let i=0;i<5;i++)
    box(i%2 ? '#928d8a' : '#e1dcd5',x,3.484-i*.005,1.37,.59-i*.092,.019,.55-i*.085);
  box(ink,0,2.96,2.08,.114,.274,1.8);
  for (const z of [1.55,2.61]) b.disc(silver,0,z,3.2,.007,.007,.30,6);
  for (const s of sides) {
    sign(s*.061,3.041,2.08,.144,.157,'','6','transparent','#ffffff',s*Math.PI/2);
    b.quad('#f3b429',[s*.059,3.231,2.21],[s*.059,3.231,1.95],[s*.059,3.13,2.07],[s*.059,3.13,2.09]);
    box(ink,s*2.68,2.966,1.074,.108,.25,.26);
    b.disc(silver,s*2.68,1.074,3.216,.009,.009,.284,6);
    for (const [x,z] of [[0,1.852],[2.68,1.074],[-2.68,1.074]]) {
      box('#f9f9ee',x+s*.059,3.015,z,.009,.073,.103);
      for (const dz of [-.027,.027]) b.rod(white,[x+s*.052,3.121,z+dz],[x+s*.064,3.121,z+dz],.023,.023,10);
    }
    box('#268566',s*.059,3.025,2.47,.009,.149,.154);
    b.rod(white,[s*.062,3.099,1.48],[s*.062,3.099,1.276],.007);
    for (const dy of sides) b.rod(white,[s*.062,3.099,1.276],[s*.062,3.099+dy*.066,1.336],.007);
  }

  // Glass overlook and continuous inboard rail on paired button fixings.
  box(silver,0,0,4.432,15.84,.059,.069);
  b.rod(steel,[-7.92,.915,4.317],[7.92,.915,4.317],.032,.032,14);
  for (let i=-6;i<6;i++) {
    const x = (i+.5)*1.32;
    flat('glass:#bcddde',x,.052,4.432,1.312,1.142);
    box('#91acaf',x,1.19,4.432,1.311,.008,.013);
    if (i===-6) continue;
    for (const s of sides) {
      const u = x-.66+s*.105;
      b.rod(steel,[u,.808,4.45],[u,.808,4.392],.029,.029,10);
      b.rod(silver,[u,.808,4.395],[x-.66,.901,4.317],.012);
    }
  }
}
