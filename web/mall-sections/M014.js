export const section = {
  title: 'Stacked Koton escalators at the food court',
  fa: 'پله‌برقی‌های طبقاتی کوتون کنار فودکورت',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/3e0tebjkiJDSan-34e20431eae04a2bb4083252281f6ff2.jpg', // Balad poi_photo-3821508
    'https://cdn.balad.ir/crowd-images/all/original/3e0tebjkiJDSan-ddfa2aa091494d5aa0053629df41b989.jpg', // poi_photo-3821513
    'https://cdn.balad.ir/crowd-images/all/original/3e0tebjkiJDSan-9cb302ea313e4af29b464116d681f3e6.jpg'  // poi_photo-3821505
  ],
  observed: 'Parallel diagonals rising to the left, white Koton repeats on black riser bands, satin panel joints and luminous strips below. A rider view shows dark looping belts, ribbed treads and amber comb lights; the gallery has glass guards with paired chrome fixings.',
  estimated: 'Two tiers of the stack isolated. Lane pairing, 4.2 m rise, panel pitch and rear gallery depth estimated. The landing details are taken from another angle in the same hall; the obscured shop interiors are reduced to lit glazing.',
  camera: [6.8, 1.65, 9.1], target: [1, 3.6, 0]
};

export function draw(b, sign) {
  const chrome='metal:#c7c9c7', steel='metal:#8d9499', trim='metal:#474950', black='#12131a';
  const light='glow:#fff7e6', glass='glass:#94b3b0', ivory='plaster:#f5eee2', sides=[-1,1];
  const rise=4.2, grade=rise/6.6;
  // The lettering follows the incline, including the little four-lobed O's.
  function print(x,y,s,tilt) {
    const a=tilt*Math.atan(grade), c=Math.cos(a), d=Math.sin(a);
    const p=(u,v)=>[x+s*u*c+v*d,y-s*u*d+v*c,s*1.548];
    function stroke(u,v,w,h,r=.025) {
      const t=r/Math.hypot(w-u,h-v), dx=(h-v)*t, dy=(u-w)*t;
      b.quad('#f8f8f4',p(u+dx,v+dy),p(w+dx,h+dy),p(w-dx,h-dy),p(u-dx,v-dy));
    }
    stroke(-.578,-.108,-.578,.108); stroke(-.563,0,-.418,.099); stroke(-.56,.017,-.418,-.1);
    stroke(0,-.108,0,.104); stroke(-.095,.084,.095,.084);
    stroke(.419,-.105,.419,.080); stroke(.395,.08,.58,.08); stroke(.56,.08,.56,-.105);
    for (const o of [-.25,.25]) {
      const petal=(i,r)=>p(o+r*Math.cos(i*Math.PI/8),r*Math.sin(i*Math.PI/8));
      const edge=i=>petal(i,[.122,.11,.08,.11][i%4]);
      for (let i=0;i<16;i++) b.quad('#f8f8f4',edge(i),edge(i+1),petal(i+1,.027),petal(i,.027));
    }
  }
  for (const base of [0,rise]) {
    const path=[[-5.05,rise],[-3.78,rise],[-3.44,4.15],[-2.9,4-.2*grade+.073],
      [2.9,.4*grade],[3.44,.05],[3.78,0],[5.05,0]].map(([x,y])=>[x,y+base]);
    // Folded metal casing and recessed white light channels under the pair.
    for (let i=1;i<path.length;i++) {
      const [x,y]=path[i-1], [X,Y]=path[i];
      const strip=(key,h,z,H,Z)=>b.quad(key,[x,y+h,z],[X,Y+h,z],[X,Y+H,Z],[x,y+H,Z]);
      strip(trim,-1.23,-1.45,-1.23,1.45);
      for (const s of sides) {
        strip('metal:#b4afa9',.04,s*1.54,-1.16,s*1.54);
        strip(chrome,-1.16,s*1.54,-1.23,s*1.45);
        strip(ivory,-1.24,s*.12,-1.24,s*1.39);
        for (const z of [.22,1.16]) strip(light,-1.25,z*s,-1.25,(z+.17)*s);
        strip(black,.012,s*1.545,.69,s*1.545);
        strip(chrome,.69,s*1.545,.707,s*1.545);
        strip(steel,.012,s*1.545,.012,s*1.29);
        for (const lane of sides) {
          const z=lane*.77, belt=z+s*.653;
          strip(trim,-.14,z+s*.503,.204,z+s*.503);
          strip(chrome,.204,z+s*.503,.227,z+s*.75);
          strip(steel,.227,z+s*.75,.018,z+s*.75);
          strip(chrome,.224,belt-s*.043,.263,belt-s*.043);
          strip(glass,.24,belt,.945,belt);
          const a=Math.max(x,-4.68), t=Math.min(X,4.68);
          b.rod(black,[a,y+.956,belt],[t,Y+.956,belt],.043,.043,8);
          strip(chrome,.905,belt,.928,belt);
        }
      }
    }
    for (const s of sides) {
      for (let i=-3;i<=3;i++) {
        const x=i*.89, y=base+2.1-x*grade;
        b.quad(steel,[x,y,1.543*s],[x+.013,y,1.543*s],[x+.013,y-1.16,1.543*s],[x,y-1.16,1.543*s]);
      }
      for (const x of [-2.05,0,2.05]) print(x,base+2.46-x*grade,s,1);
      for (const e of sides) print(e*4.32,base+(e<0?rise:0)+.35,s,0);
    }
    for (const lane of sides) {
      const z=lane*.77, flutes=lane>0?24:12;
      const step=(key,x,y,X,Y,u,v)=>b.quad(key,[x,y,z+u],[X,Y,z+u],[X,Y,z+v],[x,y,z+v]);
      for (let i=-2;i<=22;i++) {
        const x=3.465-i*.33, y=base+.005+Math.max(0,Math.min(20,i))*.21;
        step(steel,x,y,x-.33,y,-.502,.502);
        step(chrome,x,y+.002,x-.018,y+.002,-.5,.5);
        if (i>0 && i<=20) step(trim,x,y,x,y-.21,-.502,.502);
        for (let j=0;j<flutes;j++) {
          const u=(j+.5)/flutes-.5;
          step(trim,x-.02,y+.002,x-.33,y+.002,u,u+.009);
          if (i>0 && i<=20 && j%2===0) step(steel,x+.002,y,x+.002,y-.21,u,u+.009);
        }
      }
      for (const e of sides) {
        const y=base+(e<0?rise:0);
        b.box(chrome,e*4.915,y-.05,z,1.58,.061,1.53);
        for (let j=0;j<15;j++) step(steel,e*(4.15+j*.1),y+.013,e*(4.16+j*.1),y+.013,-.71,.71);
        step('metal:#dba859',4.125*e,y+.015,4.17*e,y+.015,-.5,.5);
        for (const s of sides) {
          const belt=z+s*.653;
          b.box('glow:#ff9d29',4.148*e,y+.016,z+.44*s,.045,.016,.105);
          const turn=i=>[e*(4.68+.37*Math.sin(i*Math.PI/10)),y+.586+.37*Math.cos(i*Math.PI/10),belt];
          for (let i=0;i<10;i++) b.rod(black,turn(i),turn(i+1),.043,.043,7);
        }
      }
    }
  }
  // Stepped ivory balcony fronts, black stone sills and clamp-mounted glass.
  function gallery(x,y,z,w,n) {
    b.box(ivory,x,y-1.05,z-2.51,w,1.05,5);
    b.box(steel,x,y-.73,z,w,.06,.12);
    b.box(ivory,x,y-.66,z,w,.64,.23);
    b.box(ivory,x,y-.94,z,w,.22,.115);
    b.box(black,x,y-.035,z,w,.113,.23);
    b.rod(chrome,[x-w/2,y+1.08,z],[x+w/2,y+1.08,z],.038);
    for (let i=0;i<=n;i++) {
      const u=x-w/2+w*i/n;
      if (i<n) b.quad(glass,[u+.01,y+.08,z],[u+w/n-.01,y+.08,z],[u+w/n-.01,y+1,z],[u+.01,y+1,z]);
      b.box(chrome,u,y+.06,z-.055,.035,1,.04);
      for (const v of [.25,.86]) {
        b.box(chrome,u,y+v,z+.012,.188,.021,.022);
        for (const s of sides) b.rod(chrome,[u+s*.083,y+v,z-.01],[u+s*.083,y+v,z+.046],.027,.027,6);
      }
      if (i<n) b.disc(light,u+.7,z-.6,y-1.064,.09,.09,.02,10);
    }
  }
  b.box('stone:#d2c3ad',0,-.24,2.1,26,.24,20);
  for (const s of sides) {
    b.floor('#383131',s*6.04,1,.14,16,.003);
    b.floor('#83796c',s*4.92,0,1.9,3.3,.002);
  }
  b.floor(black,0,4.35,26,.16,.004);
  for (const y of [rise,2*rise]) {
    gallery(0,y,-1.84,10.1,7);
    for (const s of sides) {
      gallery(s*9.025,y,1.73,7.95,6);
      b.box(ivory,s*9.025,y-1.05,-5.05,7.95,1.05,3.54);
    }
  }
  sign(8.67,8.05,1.86,5.55,.59,'کافه رستوران دنجا','','transparent','#345052');
  sign(8.67,3.85,1.86,4.25,.6,'','STJ BABIES','transparent','#272535');
  // Glazed return behind the escalator well.
  b.box(ivory,0,11.45,-2,26,.24,10);
  for (const y of [0,rise,2*rise]) for (let i=-3;i<=3;i++) {
    const x=i*3.65, pale=(i+(y===rise?1:0))%2===0;
    b.box(pale?'#ddc6a9':'#544b48',x,y,-6.84,3.66,3.12,.1);
    b.box(black,x,y,-6.45,3.65,.14,.67);
    b.box('stone:#393435',x-1.82,y,-6.2,.39,3.13,.77);
    for (const s of sides) {
      b.box(light,x+s*1.41,y+.14,-6.68,.041,2.8,.06);
      b.box(trim,x+s*.61,y,-6.07,.037,3.1,.07);
    }
    b.quad(glass,[x-1.7,y,-6.1],[x+1.7,y,-6.1],[x+1.7,y+3.1,-6.1],[x-1.7,y+3.1,-6.1]);
    b.box(light,x,y+2.97,-5.73,3.12,.04,.12);
  }
}
