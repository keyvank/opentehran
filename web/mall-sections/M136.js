export const section = {
  title: 'Atlas Mall · Glass balustrades at the gallery turn',
  fa: 'اطلس مال · جان‌پناه شیشه‌ای در گوشهٔ گالری',
  photos: [
    // Balad poi_photo-374957 (@marco_polo.ir), poi_photo-2862826, poi_photo-3566433, poi_photo-3566432
    'https://cdn.balad.ir/crowd-images/all/original/ei_1626605377077.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/9a654601e8ff4c71b62c87b2e1f0c8b8-image_picker4452061d-1011-4ba5-b6e6-c9986e94010a.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/e71d5812a47f48c1b9976fdb992d0873-image_pickera152dbfb-fe5c-46da-8daf-3b083f26f99a.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/ad093a725e884bac8329277ee5e0c2f5-image_picker2bd48ffe-f290-4274-9b30-ad8e56c591fa.jpg'
  ],
  observed: 'At the square corner, green-edged panes meet without posts beneath a narrow silver cap. Across the opening the white panelled fascia and its black slot follow a dogleg and rounded return. Triangular roof shadows cross the stone paving.',
  estimated: 'Pane widths, channel section, bend radii and floor heights are scaled from the photographs. The opening is shortened; the shop backdrop uses the later car exhibition views. The crop omits the escalators.',
  camera: [1.32, 1.64, 2.35], target: [-.36, 1.01, -.4]
};

export function draw(b, sign) {
  const white = 'plaster:#f3f1e9', steel = 'metal:#c6c6bf', dark = '#1b2025', light = 'glow:#fff1d2';
  const pitch = 5.15, soffit = 3.84;
  // Each station holds the glass centre, a mitre vector, and the back edge of the deck.
  function gallery(y) {
    const low = y < 0, right = low ? -1.2 : 0, front = low ? -.6 : 0, r = low ? .48 : 1.2;
    const path = [[-13.2,front,-1,1,-18,4.8], [right,front,1,1,4.8,4.8]];
    for (let i=0; i<=8; i++) {
      const a = i*Math.PI/16, u = Math.cos(a), v = -Math.sin(a);
      path.push([right+r*(u-1), -8.4+r*(1+v), u,v, 4.8-1.5*Math.max(0,i-4), -7.2-1.8*Math.min(i,4)]);
    }
    if (!low) path.push([-3.6,-8.4,.414,-1,-3.6,-14.4], [-4.8,-9.6,.414,-1,-4.8,-14.4]);
    path.push([-13.2,low ? -8.4 : -9.6,-1,-1,-18,-14.4]);
    path.forEach((a,i) => {
      const c = path[(i+1)%path.length], len = Math.hypot(c[0]-a[0],c[1]-a[1]);
      const mix = (j,t) => a[j]*(1-t)+c[j]*t;
      const p = (t,h,d) => d === null ? [mix(4,t),y+h,mix(5,t)] :
        [mix(0,t)+d*mix(2,t), y+h, mix(1,t)+d*mix(3,t)];
      const band = (key,h,d,H,D=d,s=0,e=1) => b.quad(key,p(s,h,d),p(e,h,d),p(e,H,D),p(s,H,D));

      // Recessed black ribbon between two depths of white cladding.
      band(y ? 'stone:#c2b9ae' : 'stone:#a59f99', 0,null,0,-.065);
      band(white,0,-.065,-.335);
      band('#828581',-.335,-.065,-.355,-.03);
      band('#11151b',-.355,-.03,-.456);
      band('#353a3e',-.456,-.03,-.47,-.065);
      band('plaster:#e7e6df',-.47,-.065,-1.28);
      band('#d1d1cb',-1.28,-.065,-1.31,-.038);
      band(white,-1.31,-.038,-1.31,null);
      band('#dedbd4',-1.31,null,0);

      // Continuous flush shoe, narrow gasket and bevelled cap. Sweep through
      // the same mitres as the fascia so there are no posts at the corners.
      band('#726f67',.005,.046,.005,.105);
      band('metal:#797d79',.018,-.049,.018,.049);
      band(dark,.022,-.016,.022,.016);
      band('metal:#eff1e9',1.125,-.023,1.125,.023);
      band('#434844',1.08,-.028,1.08,.028);
      for (const s of [-1,1]) {
        band('metal:#535c59',0,.049*s,.018);
        band(steel,.018,.018*s,.024,.016*s);
        band('#47756a',.023,.01*s,.035);
        band('metal:#737a7e',1.08,.028*s,1.088,.034*s);
        band(steel,1.088,.034*s,1.107);
        band('metal:#f7ecd9',1.107,.034*s,1.118,.032*s);
        band('#f1eeea',1.118,.032*s,1.125,.023*s);
      }
      const count = Math.max(1,Math.round(len/1.26)), gap = .003/len;
      for (let j=0; j<count; j++) {
        const start = j/count, end = (j+1)/count;
        const curve = i>=2 && i<10, joint = !curve || (i-2)%4 === 0;
        band('glass:#a7d6c9',.023,0,1.08,0,start+(joint ? gap : 0),end);
        if (!joint) continue;
        b.quad('#396b5e',p(start,.023,-.01),p(start,.023,.01),p(start,1.08,.01),p(start,1.08,-.01));
        band('#87b4a4',.023,.009,1.08,.009,start+gap,start+2*gap);
        band('#427c70',.023,-.009,1.08,-.009,start+gap,start+1.6*gap);
        band('#b6b7b2',-.01,-.066,-.333,-.066,start,start+3*gap);
        band('#b2b4b1',-.47,-.066,-1.28,-.066,start,start+3*gap);
      }
    });
  }
  for (const y of [-pitch,0,pitch]) gallery(y);
  b.box('stone:#93897f',-6.6,-9.6,-4.8,22.8,.2,19.2);

  // Pools of daylight through the triangulated roof. Taper the penumbra
  // towards each node, leaving the stone joints continuous through the light.
  const sun = ['stone:#afa69d','stone:#beb2a4','stone:#cdbfad','stone:#d8cab6','stone:#e1d3bd','stone:#e7d9c3'];
  for (let i=-5; i<2; i++) for (let j=-4; j<2; j++) {
    if (i<0 && j<0) continue;
    const x = 1.8*i, z = 1.8*j;
    const corners = [[x,z],[x+1.8,z],[x+1.8,z+1.8],[x,z+1.8]];
    corners.forEach((a,k) => {
      const tri = [a,corners[(k+1)%4],[x+.95,z+.86]];
      const mean = t => (tri[0][t]+tri[1][t]+tri[2][t])/3;
      const inset = f => tri.map(([u,v]) => [u+(mean(0)-u)*f,.002,v+(mean(1)-v)*f]);
      let outer = inset(.06);
      for (let m=0;m<sun.length-1;m++) {
        const inner = inset(.11+m*.049);
        for (let q=0;q<3;q++) b.quad(sun[m],outer[q],outer[(q+1)%3],inner[(q+1)%3],inner[q]);
        outer = inner;
      }
      b.quad(sun.at(-1),...outer,outer[2]);
    });
  }
  for (let i=-15;i<=6;i++) b.floor('#978f83',i*.6,i<0 ? 1.8 : -1.8,.005,i<0 ? 3.6 : 10.8,.003);
  for (let i=-12;i<=6;i++) b.floor('#978f83',i<0 ? 1.8 : -2.7,i*.6,i<0 ? 3.6 : 12.6,.005,.0032);

  // White column shells with exposed stainless necks and skirtings.
  for (const y of [-pitch,0]) {
    for (const [x,z] of [[-12.5,-10.4],[-5.15,-10.4],[-3.3,-9.3],[1,-7.3],[-14,-3],[-11,1]]) {
      b.lathe(steel,x,z,y,[[.39,0],[.39,.09],[.355,.09],[.355,soffit]],20);
      b.lathe(white,x,z,y,[[.355,.09],[.42,.09],[.42,3.65],[.355,3.65]],24);
      for (const s of [-1,1]) b.box('#b5b4ac',x,.09+y,z+s*.42,.009,3.56,.004);
    }
    for (let i=0;i<13;i++) {
      const x = -16.8+i*1.6, z = x<-4.7 ? -10.16 : -9.16;
      b.disc('metal:#626565',x,z,y+soffit-.025,.094,.094,.025,10);
      b.disc(light,x,z,y+soffit-.03,.073,.073,.008,10);
    }
    b.box('#303135',-6.6,y+3.78,-11.34,22,.06,.105);
    b.box(light,-6.6,y+3.8,-12.1,22,.04,.16);
  }

  // A shallow slice of the lit frontage opposite the guard.
  b.box('#383735',-6.6,-9.4,-14.45,22.8,17.9,.13);
  for (const x of [-17.96,4.76]) {
    b.box('#45423e',x,-9.4,-4.8,.08,17.9,19.2);
    for (let i=0;i<12;i++) {
      const d = x<0 ? 1 : -1, z = -13.6+i*1.6;
      b.box(i%3 ? 'stone:#99816c' : '#383638',x+d*.1,0,z,.1,3.34,1.53);
      b.box(dark,x+d*.38,0,z-.79,.13,3.4,.065);
      b.quad('glass:#acb8bd',...[0,1,1,0].map((v,n) => [x+d*.43,v*3.4,z+(n<2 ? -.79 : .79)]));
    }
  }
  for (let i=0;i<6;i++) {
    const x = -16.1+i*3.8;
    for (const y of [-pitch,pitch]) {
      b.box(i%3===2 ? '#75716b' : '#312f30',x,y,-13.5,3.75,3.36,.1);
      b.box(dark,x-1.86,y,-13.18,.09,3.4,.15);
      b.box(steel,x,y,-13.18,.025,3.36,.04);
      b.quad('glass:#97a9b5',[x-1.82,y,-13.18],[x+1.82,y,-13.18],[x+1.82,y+3.36,-13.18],[x-1.82,y+3.36,-13.18]);
    }
    b.box(['#504439','#dbc7a6','wood:#bd865e','stone:#857060','#c7c6bf','#49383a'][i],x,0,-14.22,3.72,3.4,.15);
    b.box(dark,x-1.86,0,-13.16,.11,3.47,.16);
    b.box('#303132',x,3.34,-13.16,3.8,.13,.16);
    b.quad('glass:#c7d4da',[x-1.83,0,-13.1],[x+1.83,0,-13.1],[x+1.83,3.34,-13.1],[x-1.83,3.34,-13.1]);
    if (i!==2 && i!==4) continue;
    for (let j=0;j<4;j++) {
      b.box(i===2 ? 'wood:#d7aa78' : white,x,.7+j*.45,-13.92,3.2,.056,.38);
      for (let k=0;k<8;k++) b.box(['#f8e4ce','#313537','#c1cccf'][(k+j)%3],x-1.4+k*.4,.76+j*.45,-13.9,.21,.18+.05*((k*j+i)%4),.12);
    }
    b.box(light,x,3.25,-13.64,3,.04,.09);
    b.box('#e2d9c7',x,0,-13.48,2.6,.85,.58);
  }
  sign(-.9,2.79,-13.02,2.45,.53,'','SAMSUNG','transparent','#e9faff');
  // Concentric blue shop light and single floor pot visible behind the far panes.
  for (const [j,r] of [.41,.33,.23,.09].entries()) {
    const z = -13.07+j*.012;
    b.rod(j%2 ? 'glow:#97eeff' : 'glow:#1346bc',[-7.42,2.65,z],[-7.42,2.65,z+.01],r,r,28);
  }
  const px = -8.65, pz = -10.86;
  b.disc('#847e75',px,pz,.001,.41,.41,.003,18);
  b.lathe('stone:#66655e',px,pz,0,[[.21,0],[.31,.1],[.35,.37],[.31,.51],[.27,.51],[.27,.46]],18);
  b.disc('#483932',px,pz,.44,.28,.28,.03);
  b.rod('wood:#594434',[px,.45,pz],[px,1.91,pz],.028,.009);
  for (let i=0;i<32;i++) {
    const a = i*2.4, u = Math.cos(a), v = Math.sin(a), h = .78+i*.036;
    const leaf = (d,w,t) => [px+u*d-v*w,h+t,pz+v*d+u*w];
    b.rod('#495334',leaf(0,0,0),leaf(.15,0,.08),.009,.006,5);
    b.quad(['#386045','#60773d','#44643f'][i%3],leaf(.14,0,.07),leaf(.25,.065,.16),
      leaf(.33+.06*(i%3),0,.21),leaf(.27,-.065,.13));
  }
}
