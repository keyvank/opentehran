// Tirajeh II, Balad gallery 6IQSwag0LcGhui. The left return beside the palm in 283697.
export const section = {
  title: 'The palm-side gallery turn', fa: 'پیچ رواق کنار نخل',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/6IQSwag0LcGhui-d5798953dadf4d1cb846cbf0f8cf52c3.jpg', // poi_photo-283697
    'https://cdn.balad.ir/crowd-images/all/original/6IQSwag0LcGhui-5a82013011594ff48c0bbdde52f7b37f.jpg', // poi_photo-283704
    'https://cdn.balad.ir/crowd-images/all/original/6IQSwag0LcGhui-108d0c18e9fe4353a322f70070eab25f.jpg', // poi_photo-283698
    'https://cdn.balad.ir/crowd-images/all/original/6IQSwag0LcGhui-f1224b20b4854e0ab39be344bf3250a7.jpg'  // poi_photo-283705
  ],
  observed: 'Glass rails meet a dark, horizontally grained pier with a pale jointed face. The layered white fascia has a black slot along the side gallery, tiny hanging lights and a brown rim. A fan palm reaches the turn below the dotted shop displays.',
  estimated: 'Section viewed back from the void. Gallery widths, rail fittings, concealed soffit depths and palm spread scaled from the guard height. Inlay and lights follow the corridor view; merchandise and graphics simplified, lettering unreadable.',
  camera: [3.65, 1.66, 5.38], target: [0, 1.55, 0]
};

export function draw(b, sign) {
  const white='plaster:#faf6ec', cream='stone:#eadfce', walnut='wood:#714532', dark='wood:#412821';
  const steel='metal:#b9c3c0', black='metal:#282528', glass='glass:#b8d7db', lamp='glow:#fff3d4';
  const cloth=['#be2f31','#304160','#f9d493','#438f99','#e6dac9','#792e50','#372d32'];
  // Two perpendicular runs. Local u follows the rail, depth is positive out into the void.
  for (const side of [false,true]) {
    const p=(u,y,d)=>side?[d,y,u]:[u,y,d];
    const box=(k,u,y,d,w,h,t)=>b.box(k,...p(u,y,d),...p(w,h,t));
    const pane=(k,l,r,y,h,d)=>b.quad(k,p(l,y,d),p(r,y,d),p(r,y+h,d),p(l,y+h,d));
    const disc=(k,u,y,d,r,h)=>{const [x,,z]=p(u,y,d); b.disc(k,x,z,y,r,r,h,10);};
    const start=side ? .53 : .43, span=7.2-start, mid=start+span/2;
    const c=side?3.45:1.5, len=side?7.5:11.4;
    for (const top of [0,5.4]) {
      box('plaster:#ddd6ca',c,top-1.72,-2.25,len,1.708,3.9);
      box(white,mid,top-1.03,-.125,span,1,.41);
      box(walnut,mid,top-.12,-.11,span,.13,.44);
      box(dark,mid,top-.138,.095,span,.018,.036);
      box(side?black:'plaster:#e7e2db',mid,top-1.25,-.173,span,.22,.33);
      if (side) for(let j=0;j<4;j++) box('metal:#4b4945',mid,top-1.22+j*.049,0,span,.013,.028);
      box(white,mid,top-1.46,-.17,span,.21,.38);
      box('plaster:#d1cbc1',mid,top-1.72,-.245,span,.26,.23);
      // Fine drops against the fascias, not a fluted wall.
      for (let j=0;j<54;j++) {
        const x=start+.067+j*.123, h=.25+(j*13%9)*.069;
        pane('#dfdcd7',x,x+.006,top-.14-h,h,.106);
        for(let i=0;i<3;i++) pane('glow:#fffdef',x-.004,x+.01,top-.14-h*(i+1)/3,.023,.108);
      }
    }
    // Narrow toe channel, black fins with stand-offs, laminated glass and capped handrail.
    box(steel,mid,.007,0,span,.071,.074);
    box(black,mid,.969,0,span,.018,.052);
    box(steel,mid,.987,0,span,.032,.082);
    box(walnut,mid,1.019,0,span,.055,.103);
    b.rod('wood:#9e6846',p(start,1.053,.046),p(7.2,1.053,.046),.017,.017,8);
    for(let i=0;i<=5;i++) {
      const u=start+span*i/5;
      box(black,u,.016,-.031,.037,.962,.052);
      box(steel,u,.012,-.018,.086,.093,.106);
      for(const y of [.205,.871]) {
        box(black,u,y-.022,0,.115,.044,.036);
        for(const s of [-1,1]) b.rod(steel,p(u+s*.042,y,.016),p(u+s*.042,y,.031),.017,.017,6);
      }
      if(i===5) break;
      const a=u+.006, e=u+span/5-.006;
      pane(glass,a,e,.066,.91,.008);
      pane('#7d9b96',a,a+.007,.066,.91,.009);
      b.quad('glass:#efffff',p(a,.26,.011),p(e,.47,.011),p(e,.491,.011),p(a,.281,.011));
    }
    // Recessed slat field framed with white strips carrying two rows of lamps.
    box('wood:#342620',c,3.65,-2.14,len,.04,2.38);
    for(let j=0;j<Math.floor(len/.135);j++)
      box(j%4===0?'wood:#754b32':'wood:#5a3626',c-len/2+.065+j*.135,3.566,-2.14,.064,.092,2.38);
    for(let d of [-.6,-3.69]) for(let j=0;j<(side?6:9);j++) {
      const u=6.6-1.2*j;
      disc(steel,u,3.652,d,.115,.03);
      disc(lamp,u,3.645,d,.087,.01);
    }
    // Lit returns of the windows. Leave the corner entrance open to the racks behind.
    box('plaster:#c9b29a',1.5,-4.2,-4.32,11.4,2.48,.24);
    box(cream,1.5,-.13,-4.94,11.4,.13,1.48);
    box('plaster:#f6dcad',1.5,0,-5.62,11.4,3.68,.12);
    box(white,1.5,3.2,-4.93,11.4,.48,1.46);
    box(dark,1.5,3.12,-4.198,11.4,.133,.085);
    box('glow:#ffdf92',1.5,3.169,-4.51,11.4,.033,.055);
    for(let j=0;j<7;j++){
      const a=-2.6+j*1.4;
      pane('glass:#e2eced',a,a+1.393,.05,3.09,-4.21);
      box(steel,a,.05,-4.21,.016,3.08,.02);
      box(black,a+.7,0,-4.21,1.398,.052,.054);
    }
    box(walnut,-3.86,.02,-4.19,.67,3.65,.21);
    box(cream,-3.86,.02,-4.07,.59,3.65,.036);
    for(const u of [-2.49,-.56]) box(steel,u,0,-4.94,.035,1.81,.06);
    box(steel,-1.525,1.76,-4.94,1.96,.041,.045);
    for(let j=0;j<16;j++) {
      const u=-2.4+j*.117;
      box(steel,u,1.53,-4.94,.023,.25,.033);
      box('fabric:'+cloth[(3*j+Number(side))%7],u,.78+(j%3)*.06,-4.94,.098,.81-(j%3)*.06,.47);
    }
    // White display steps and the paired dark/red outfits seen across the junction.
    box(cream,3.65,0,-4.91,7.04,.175,1.34);
    box(lamp,3.65,.163,-4.23,7,.012,.02);
    const outfits=side?[[.18,'#c89c69'],[5.07,'#365775']]:[[2.28,'#282433'],[3.73,'#c92431']];
    for(const [u,k] of outfits) {
      const skin='plaster:#f4dfbd';
      disc('stone:#b89e81',u,.174,-4.89,.349,.013);
      for(const s of [-1,1]) {
        box(black,u+.096*s,.187,-4.85,.114,.085,.244);
        b.rod('fabric:#303242',p(u+.096*s,.243,-4.9),p(u+.079*s,.98,-4.9),.056,.087,7);
        b.rod('fabric:'+k,p(u+.16*s,1.402,-4.9),p(u+.235*s,1.035,-4.89),.074,.047,7);
        b.rod(skin,p(u+.235*s,1.035,-4.89),p(u+.238*s,.866,-4.858),.04,.033,6);
      }
      b.lathe('fabric:'+k,...(side?[-4.9,u]:[u,-4.9]),.894,[[.193,0],[.158,.23],[.204,.497],[.061,.576]],9,.75);
      b.ball(skin,...p(u,1.59,-4.9),.098,.144,.1,8);
    }
  }
  // Graphic panels in 283697: spotted vertical band and the cool blue angled display.
  b.box('plaster:#e9dfbc',.51,.18,-4.39,1.16,2.96,.23);
  for(let i=0;i<11;i++) {
    const r=[.16,.22,.089,.129][i%4], x=.49+(i%2?.24:-.22), y=.414+i*.239;
    b.rod(i%4===0?'#99a445':'#242127',[x,y,-4.284],[x,y,-4.25],r,r,14);
  }
  b.box('#adc4da',-4.435,.18,2.56,.081,2.94,3.64);
  for(let j=0;j<18;j++) {
    const z=.9+j*.102;
    b.quad(j%5?'#dde5eb':'#445d79',[-4.38,.22,z],[-4.38,.22,z+.057],[-4.38,3.1,z+1.296],[-4.38,3.1,z+1.24]);
  }
  // Large pale flags with staggered warm squares in the walking strip.
  for(let i=-7;i<12;i++) for(let j=-7;j<12;j++) if(i<0||j<0) {
    const accent=(i===-5&&(j+9)%4===0)||(j===-6&&(i+10)%4===0);
    b.floor(accent?'stone:#b48d76':(i+2*j)%5?'stone:#eee6d9':'stone:#ebdfce',i*.6+.3,j*.6+.3,.596,.596,0);
  }
  // Pier passes through both slabs, with shadow gaps between the stone facing panels.
  b.box(dark,0,-4.2,0,.868,9.6,1.068);
  for(let j=0;j<60;j++) b.box(j%5?'wood:#663e2c':'wood:#754935',0,j*.16-4.2,0,.874,.157,1.075);
  b.box(black,.451,-4.2,0,.033,9.6,1.1);
  for(let j=0;j<12;j++) b.box('stone:#f4eee1',.474,j*.8-4.2,0,.028,.793,1.057);
  b.floor('#a69683',0,0,1.015,1.163,.003);
  b.box(steel,0,0,0,.91,.085,1.085);
  // Fan palm just short of this floor. Pleated leaflets splay from inclined petioles.
  const x=2.56,z=1.84;
  for(let j=0;j<19;j++) b.disc(j%3?'wood:#543725':'wood:#453029',x,z,-4.2+j*.125,.22+j*.003,.22+j*.003,.125,12);
  for(let i=0;i<23;i++) {
    const a=2.4*i, c=Math.cos(a), s=Math.sin(a), t=.38+(i%6)*.192;
    const pt=(r,y,w=0)=>[x+c*r-s*w,y,z+s*r+c*w], y=-.69-.49*t+(i%3)*.059;
    const root=pt(t,y);
    b.rod('#797542',pt(.13,-1.97),root,.029,.012,5);
    const fan=(j,l,h=0)=>pt(t+l*(.1+.44*t)+h,y+l*(.97-.4*t-.012*j*j)+h,j*l*.093);
    for(let j=-6;j<=6;j++) {
      const m=fan(j,.66,.041), l=fan(j-.52,.67), r=fan(j+.52,.67), tip=fan(j,1+(i*j%5)*.021);
      b.quad(i%2?'#507054':'#376050',root,l,tip,m);
      b.quad(i%3?'#749071':'#93a689',root,m,tip,r);
    }
  }
}
