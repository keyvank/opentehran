export const section = {
  title: 'Charsou’s twin escalators beside the video walls',
  fa: 'پله‌های برقی دوقلوی چارسو کنار نمایشگرها',
  photos: [
    // Balad, Charsou Bazaar, poi_photo-836300 (side elevation)
    'https://cdn.balad.ir/crowd-images/all/original/5c2f777b88624d4d8192dd4c48a21c21-ei_1644679528127.jpg',
    // poi_photo-836299 (overhead view of the separate landing plates and tracks)
    'https://cdn.balad.ir/crowd-images/all/original/52ecc82a5dd743f4b6d95d0fcb44554b-ei_1644679528112.jpg'
  ],
  observed: 'The clear-sided pair climbs past stacked blue video walls. Four black rails curl back over silver decks, with dark treads, a jointed white casing and separate ribbed landing plates. Vertical Samsung banners hang from the higher gallery.',
  estimated: 'Rise, pitch, glass joints and landing depths scaled from people and rails. Tread fluting is coarsened. The overhead view shows a different ad campaign; the screens retain only their blue field and the surrounding shop bays are abbreviated.',
  camera: [3.8, 1.65, 9.6], target: [0, 1.66, 2.45]
};

export function draw(b, sign) {
  const H = 4.62, sides = [-1, 1], steel = 'metal:#adb1af', bright = 'metal:#e2e4df';
  const shadow = '#242730', belt = '#12151a', glass = 'glass:#92babc', ivory = 'metal:#efece4';
  const light = 'glow:#fff3dc', plaster = 'plaster:#e1dbd0';
  // Station s increases uphill, along -Z. Round off both breaks in grade over four treads.
  const ramp = t => t <= -.72 ? 0 : t >= .72 ? t : (t + .72) ** 2 / 2.88;
  const level = s => (ramp(s + 3.96) - ramp(s - 3.96)) * H / 7.92;
  const stations = [-5.4,-4.68,-4.32,-3.96,-3.6,-3.24,-2.16,-1.08,0,1.08,2.16,3.24,3.6,3.96,4.32,4.68,5.4];
  const run = stations.map(s => {
    const a = Math.atan((level(s + .01) - level(s - .01)) / .02);
    return [s, level(s), -Math.sin(a), Math.cos(a)];
  });
  const sweep = (path, key, a, c) => {
    const p = ([s,y,u,v], [x,h,r=0]) => [x, y+h+v*r, -s-u*r];
    for (let i=1; i<path.length; i++) {
      const l = path[i-1], r = path[i];
      b.quad(key,p(l,a),p(l,c),p(r,c),p(r,a));
    }
  };
  // Folded white truss envelope. Panel joints are normal to the inclined soffit.
  sweep(run, plaster, [-1.57,-1.12], [1.57,-1.12]);
  sweep(run, shadow, [-1.57,-.2], [1.57,-.2]);
  for (const d of sides) {
    const x = 1.57*d;
    sweep(run, ivory, [x,0], [x,-1.12]);
    for (let j=-3; j<=3; j++) {
      const s=j*1.08, z=-s, y=level(s), xx=x+d*.002;
      b.quad('#aea995',[xx,y,z],[xx,y,z-.009],[xx,y-.836,z-.495],[xx,y-.836,z-.486]);
    }
  }
  for (const x of [-.785,.785]) {
    // Individual treads and risers with uninterrupted longitudinal flutes at the comb.
    for (let i=0; i<30; i++) {
      const z=5.4-i*.36, y=level(.18-z)+.013, lo=level(-.18-z)+.013;
      b.floor(belt,x,z-.18,1,.36,y);
      b.floor('metal:#636b73',x,z-.18,.964,.331,y+.001);
      const face = (k,l,r,d) => b.quad(k,[l,lo,d],[r,lo,d],[r,y,d],[l,y,d]);
      if (y>lo+.001) {
        face('metal:#444b53',x-.5,x+.5,z);
        b.floor('metal:#939a9e',x,z-.012,.964,.009,y+.002);
      }
      for (let j=-14; j<=14; j++) {
        const u=x+j*.033;
        b.floor('#333a41',u,z-.18,.009,.33,y+.002);
        if (y>lo+.001) face('#242930',u-.006,u+.006,z+.0015);
      }
    }
    for (const d of sides) {
      const a=x+.5*d, g=x+.635*d, e=x+.785*d;
      sweep(run,'metal:#5d6366',[a,-.2],[a,.165]);
      sweep(run,belt,[a-.004*d,.103],[a-.004*d,.124]);
      sweep(run,bright,[a,.165],[g,.165]);
      sweep(run,steel,[g,.165],[e,.017]);
      sweep(run,steel,[e,.017],[e,-.01]);
      sweep(run,light,[a+.05*d,.167],[a+.08*d,.167]);
      sweep(run,glass,[g,.164],[g,.969]);
      for (const s of [-4.68,-3.24,-2.16,-1.08,0,1.08,2.16,3.24,4.68]) {
        b.box('metal:#91a5a3',g,level(s)+.168,-s,.01,.785,.008);
      }
      // Radial glazing and a continuous rubber belt with a bright carrier under its lip.
      const path=run.map(([s,y,u,v])=>[s,y+.992,u,v]);
      for (const end of sides) {
        const y=end<0 ? 0 : H, z=-end*5.4;
        const rim=[[g,y+.964,z]];
        for (let i=1; i<=14; i++) {
          const a=i*Math.PI/14, u=end*Math.sin(a), v=Math.cos(a);
          const p=[-z+.433*u,y+.559+.433*v,u,v];
          if (end<0) path.unshift(p); else path.push(p);
          rim.push([g,y+.559+.405*v,z-.405*u]);
          if (i%2===0) b.quad(glass,[g,y+.559,z],rim[i-2],rim[i-1],rim[i]);
        }
        b.box(steel,g,y+.01,z,.232,.149,.054);
        b.box(shadow,g,y+.087,z-.03*end,.112,.069,.021);
      }
      sweep(path,belt,[g-.04,0,.026],[g+.04,0,.026]);
      sweep(path,steel,[g-.024,0,-.031],[g+.024,0,-.031]);
      for (const side of sides) {
        const u=g+side*.04;
        sweep(path,'#292c31',[u,0,.026],[u,0,-.014]);
        sweep(path,belt,[u,0,-.014],[g+side*.024,0,-.031]);
      }
      // One service plate per lane, with transverse ribs, joint, and bolted edges.
      const y=d<0 ? H : 0;
      b.floor(shadow,x,d*6.085,1.3,1.37,y+.003);
      b.floor(steel,x,d*6.085,1.266,1.345,y+.006);
      for (let j=1; j<=43; j++) b.floor(j===22?shadow:'metal:#858887',x,d*(5.4+.03*j),1.18,.009,y+.009);
      for (const side of sides) for (const z of [5.48,6.01,6.14,6.68])
        b.floor('#55595c',x+side*.609,z*d,.019,.019,y+.011);
      b.floor(bright,x,5.404*d,1.06,.095,y+.017);
      for (let j=-14; j<=14; j++) b.floor('#626768',x+j*.033,d*5.38,.009,.047,y+.019);
    }
  }

  // Two gallery edges framing the bank; the open side looks down to the next floor.
  b.box('tile:#c4bcb0',0,-H-.08,0,21.6,.08,21.6);
  for (const y of [0,H]) {
    for (const d of sides) {
      b.box(plaster,0,y-1.12,d*8.1,21.6,1.11,5.4);
      b.box('tile:#ded8cd',0,y-.012,d*8.1,21.6,.012,5.4);
      for (let i=0; i<8; i++) {
        const x=2.16+i*1.15;
        b.box(ivory,x,y-1.116,5.39*d,1.143,1.11,.034);
        b.box(glass,x,y,5.46*d,1.141,1.026,.018);
      }
      b.box(steel,6.185,y,5.46*d,9.21,.055,.069);
      b.box('metal:#494646',6.185,y+1.018,5.46*d,9.21,.064,.071);
      if ((y===0 && d<0) || (y===H && d>0)) {
        b.box(glass,-.11,y,5.46*d,3.38,1.026,.018);
        b.box('metal:#494646',-.11,y+1.018,5.46*d,3.38,.064,.071);
      }
      b.box('metal:#423e3e',-2.85,y,6*d,.85,H-1.115,.85);
      b.box('metal:#302f31',-2.85,y,6*d,.87,.104,.87);
      b.floor('#aaa397',-2.85,6*d,1.004,1.004,y+.003);
      for (const j of sides) b.box('#282527',-2.85+.426*j,y+.105,6.402*d,.004,H-1.23,.008);
    }
    b.box(plaster,-6.3,y-1.12,0,9,1.11,10.8);
    b.box('tile:#ded8cd',-6.3,y-.012,0,9,.012,10.8);
    for (let i=-4; i<=4; i++) {
      b.box(ivory,-1.796,y-1.115,i*1.2,.032,1.11,1.193);
      b.box(glass,-1.86,y,i*1.2,.016,1.027,1.193);
    }
    b.box(steel,-1.86,y,0,.065,.057,10.8);
    b.box('metal:#484543',-1.86,y+1.02,0,.07,.057,10.8);
    b.box(shadow,-3.3,y,-1.35,.85,H-1.12,.85);
    b.box(belt,-2.81,y+.874,-1.35,.18,2.45,4.25);
    for (let i=0; i<4; i++) for (let j=0; j<4; j++)
      b.box(['glow:#95c9ed','glow:#b0d8f6','glow:#c4e7fc','glow:#bcdffd'][j],-2.71,y+.925+j*.589,-2.91+i*1.04,.024,.577,1.027);
    for (let j=0; j<4; j++) {
      const z=2.39+j*.46;
      b.floor('#726c66',-2.4,z,.46,.46,y+.003);
      b.box(['fabric:#d85e34','fabric:#c4d938','fabric:#303035','fabric:#1da8b2'][j],-2.4,y+.012,z,.435,.428,.435);
    }
    for (const z of [1.46,-4.45]) {
      b.box('stone:#53524f',-2.38,y,z,.42,.46,.42);
      b.floor('#332c25',-2.38,z,.385,.385,y+.465);
      b.rod('wood:#886846',[-2.38,y+.46,z],[-2.38,y+1.26,z],.033,.021);
      for (let j=0; j<21; j++) {
        const a=j*2.4, dx=Math.sin(a), dz=Math.cos(a), r=.47-.095*(j%4);
        const leaf=(w,h)=>[-2.38+r*.64*dx+w*dz,y+h,z+r*.64*dz-w*dx];
        b.quad(j%2?'#516843':'#344e35',[-2.38,y+1.2,z],leaf(.035,1.53),[-2.38+r*dx,y+1.95-r*1.39,z+r*dz],leaf(-.035,1.5));
      }
    }
    // Illuminated accessory shelves behind the gallery, turning the far corner.
    for (const side of [true,false]) {
      const wall=(k,u,v,w,h,t,r=.06) => side ? b.box(k,t,y+v,u,r,h,w) : b.box(k,u,y+v,t,w,h,r);
      wall('metal:#413d40',0,0,21.6,3.5,-10.65,.18);
      wall(light,0,3.43,21.6,.034,-6.47,.07);
      for (let i=-2; i<=2; i++) {
        const u=i*4.2;
        wall(i%2?'metal:#383539':'metal:#484442',u,2.87,4.19,.61,-9.6,.35);
        wall(steel,u+2.06,0,.08,2.88,-9.66);
        wall(glass,u+.95,0,2.08,2.86,-9.65,.018);
        for (const d of sides) b.disc(light,side?-8:u+d,side?u+d:-8,y+3.46,.103,.103,.035,8);
        if (i===2 || i===(side?0:-1)) {
          wall('plaster:#aa9f93',u,0,3.8,2.88,-10.47);
          wall('glow:#e3edf6',u+.76,.26,1.3,2.35,-10.39);
          wall(glass,u-1.055,0,1.88,2.86,-9.65,.018);
          for (const j of sides) wall(steel,u-.1+j*.085,.95,.03,.49,-9.592);
          continue;
        }
        wall('stone:#a9a197',u,0,3.76,.7,-10.3,.46);
        for (let row=0; row<6; row++) {
          const v=.72+row*.35;
          wall(row%2?light:bright,u,v,3.92,.025,-10.27,.4);
          for (let j=0; j<14; j++) {
            const s=u+(j-6.5)*.266, k=['#ac7958','#64747f','#eee6d4','#49474d','#956859','#dbd7c6','#424549'][(row*2+j*3+i+2)%7];
            const p=(u,v)=>side?[-10.19,y+v,u]:[u,y+v,-10.19];
            b.quad(k,p(s-.105,v+.026),p(s+.104,v+.026),p(s+.104,v+.306),p(s-.105,v+.306));
          }
        }
      }
    }
  }
  b.box(light,0,H-1.141,5.92,21.6,.024,.052);
  b.box(plaster,0,H*2-1.12,0,21.6,.22,21.6);
  sign(-9.41,H+3.16,4.2,1.5,.4,'زانیس','','transparent','#f894a1',Math.PI/2);
  sign(-9.41,H+3.16,-4.2,2.27,.4,'','CITYPHONE','transparent','#ffffff',Math.PI/2);
  for (const d of sides) b.box('glow:#fc4350',-9.401,H+3.16-(d>0?.15:.024),-5.46,.032,d>0?.3:.048,d>0?.048:.3);

  // Sideways lettering on the drop banners at the high landing.
  // Stroke paths as pairs of digits in a 6 by 5 grid.
  const letters = {S:'61501001125364551504',A:'053065 1353',M:'0500336065',U:'000415556460',N:'05006560',G:'61501001041555646333'};
  for (const x of [3.37,5.67,7.97]) {
    b.box('fabric:#f1f0eb',x,H-1.43,-5.35,.58,2.45,.014);
    b.box(belt,x,H+.948,-5.39,.59,.08,.114);
    [...'SAMSUNG'].forEach((ch,i)=>{
      for (const path of letters[ch].split(' ')) {
        const p=j=>[x+.137-.055*Number(path[j+1]),H+.756-i*.29-.031*Number(path[j]),-5.336];
        for (let j=2; j<path.length; j+=2) {
          const a=p(j-2), c=p(j), angle=Math.atan2(c[1]-a[1],c[0]-a[0]);
          const edge=([u,v,w],r)=>[u-Math.sin(angle)*r,v+Math.cos(angle)*r,w];
          b.quad('#2a2930',edge(a,.024),edge(c,.024),edge(c,-.024),edge(a,-.024));
        }
      }
    });
  }
}
