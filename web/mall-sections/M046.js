// Balad, Arg Tajrish gallery, poi_photo-351812 (@marco_polo.ir, 11 June 2021).
export const section = {
  title: 'Arg Tajrish · twin panoramic lifts at the upper landing',
  fa: 'ارگ تجریش؛ آسانسورهای پانورامای دوقلو در طبقهٔ بالا',
  photos: ['https://cdn.balad.ir/crowd-images/all/original/ei_1624783630972.jpg'],
  observed: 'Two blue, round-fronted cars high in parallel black slots. Broad silver caps and dotted lights on the skirts, a pale three-pier surround, glazed landings visible below and curved galleries on both sides.',
  estimated: 'Upper two stops only, with the lower of these as floor zero. Storey height, car depth, interior handrails, guide hardware and the view through the landing doors are reconstructed from the low-angle photo.',
  camera: [-2.45, 1.65, 8.15], target: [0, 4.35, 0]
};

export function draw(b) {
  const {sin, cos, PI} = Math, H = 4.6, roof = 8.7;
  const white = 'plaster:#e1e5e4', shade = 'plaster:#b3babb', well = 'metal:#10151d';
  const steel = 'metal:#a1b0bb', edge = 'metal:#e3eff4', gun = 'metal:#364757';
  const light = 'glow:#fff7de', black = '#090f18', rail = 'metal:#71818c';
  const box = (...args) => b.box(...args);
  const strip = (key, p, q, y, h) => b.quad(key, [p[0],y,p[2]], [q[0],y,q[2]],
    [q[0],y+h,q[2]], [p[0],y+h,p[2]]);

  // The cut is through the soffit below the penultimate landing.
  box(white, 0,-1.05,-1.05, 1.08,9.25,2.7);
  box(white, 0,8.2,-1.05, 7.14,.5,2.7);
  for (const s of [-1,1]) {
    const x = s*1.52;
    box(white, s*3.035,-1.05,-1.05, 1.07,9.25,2.7);
    box(black, x,8.15,-1.06, 1.96,.05,2.66);
    for (const d of [-1,1]) {
      box(well, x+d*.968,-1.05,-1.07, .024,9.2,2.66);
      box(gun, x+d*.934,-1.05,-1.12, .044,9.2,.19);
      box(rail, x+d*.913,-1.05,-1.12, .017,9.2,.045);
      box(black, x+d*.812,-1.05,-2.16, .29,9.2,.36);
      for (let k=0;k<6;k++) box(gun, x+d*.933,k*1.53-.53,-1.12, .064,.11,.32);
    }
    // See-through lower pair of doors, with a dark spandrel between stops.
    for (const y of [0,H]) {
      box(well, x,y-1.05,-2.23, 1.4,1.05,.34);
      box(rail, x,y-.055,-2.18, 1.42,.055,.45);
      box(black, x,y+2.34,-2.23, 1.4,1.21,.34);
      box(gun, x,y+2.29,-2.18, 1.42,.08,.42);
      for (const d of [-1,1]) {
        box(steel, x+d*.648,y,-2.19, .055,2.29,.35);
        strip('glass:#89aabb', [x,0,-2.22],[x+d*.625,0,-2.22],y,2.29);
        box(rail, x+d*.009,y,-2.2, .016,2.29,.042);
        box(rail, x+d*.565,y-1.05,-1.99, .012,4.6,.012);
      }
    }

    // D-plan car: flat back, rolled metal skirts, curved safety glazing.
    const arc = (a,r,y) => [x+r*sin(a),H+y,-.49+r*cos(a)];
    const sweep = (key,a,c,r,y,t,h) => b.quad(key, arc(a,r,y),arc(c,r,y),arc(c,t,h),arc(a,t,h));
    const bands = [
      [well,.855,-.41,.907,-.36], [steel,.907,-.36,.907,-.065],
      [edge,.907,-.065,.914,-.034], [gun,.914,-.034,.887,.03],
      ['glass:#318bb9',.887,.03,.887,2.21], [gun,.887,2.21,.911,2.24],
      [edge,.911,2.24,.911,2.26], [steel,.911,2.26,.911,2.64],
      [rail,.911,2.64,.885,2.68]
    ];
    for (let i=0;i<32;i++) {
      const a = PI*(i/32-.5), c = a+PI/32;
      for (const [key,r,y,t,h] of bands) sweep(key,a,c,r,y,t,h);
      for (const [key,r,y] of [[well,.855,-.41],[rail,.887,.03],[steel,.887,2.21],[gun,.885,2.68]]) {
        const p = arc(a,r,y), q = arc(c,r,y);
        b.quad(key,p,q,[q[0],q[1],-1.95],[p[0],p[1],-1.95]);
      }
      if (i%2===0) b.rod(steel,arc(a,.79,.97),arc(a+PI/16,.79,.97),.022,.022,7);
      if (i%8===0) b.rod(rail,arc(a,.79,.97),arc(a,.883,.97),.014);
    }
    // Skylight streaks on the blue curved panes, with narrow pane seals.
    for (const a of [-1.12,-.57,.14,.67,1.02]) {
      sweep('glass:#bdeafa',a,a+.088,.892,.05,.892,2.2);
      sweep('metal:#9dd6e7',a,a+.009,.895,.05,.895,2.2);
    }
    for (const a of [-PI/6,PI/6]) sweep(rail,a,a+.014,.896,.03,.896,2.21);
    for (let k=-3;k<=3;k++) {
      const a = k*.4;
      b.rod(rail,arc(a,.901,-.208),arc(a,.922,-.208),.061,.053,12);
      b.rod('glow:#f2fcff',arc(a,.922,-.208),arc(a,.929,-.208),.038,.038,12);
      const p = arc(a,.62,2.195);
      b.disc(light,p[0],p[2],p[1],.047,.047,.016,10);
    }
    for (const d of [-1,1]) {
      box(rail,x+d*.88,H-.4,-1.22, .045,3.04,1.46);
      box(edge,x+d*.87,H,-.5, .046,2.24,.057);
      box('metal:#295675',x+d*.846,H+.04,-1.24, .025,2.16,1.41);
      box(steel,x+d*.7,H,-1.91, .35,2.22,.076);
      box('metal:#3889ae',x+d*.277,H,-1.89, .54,2.22,.047);
      box(edge,x+d*.55,H,-1.848, .026,2.22,.035);
      b.rod(steel,[x+d*.79,H+.97,-.49],[x+d*.79,H+.97,-1.87],.022);
    }
  }

  // A slice of the two galleries returning behind the shaft. Rings share the
  // same chord divisions so the balustrade shoes follow the slab precisely.
  const ring = (a,r,y=0) => [r*sin(a),y,8.3-r*cos(a)];
  for (let i=-16;i<16;i++) {
    const a = .088*i, c = .088*(i+1), mid = (a+c)/2;
    const wall = (key,r,y,h) => strip(key,ring(a,r),ring(c,r),y,h);
    const slab = (key,r,t,y) => b.quad(key,ring(a,r,y),ring(c,r,y),ring(c,t,y),ring(a,t,y));
    const wing = Math.abs(mid)>.35;
    slab(white,6.6,10.35,roof);
    slab('plaster:#968882',10.35,14.6,roof);
    wall(white,6.6,roof,1.18);
    wall('metal:#c8d8dc',10.34,roof-.045,.05);
    for (const y of [0,H]) {
      const ceiling = y ? roof : H-1.05;
      const inner = (angle,h) => Math.abs(angle)>.35 ? ring(angle,10.35,h) : [10.35*sin(angle),h,-2.38];
      for (const [key,h] of [['stone:#b9b6b3',y],[shade,y-1.05]])
        b.quad(key,inner(a,h),inner(c,h),ring(c,14.6,h),ring(a,14.6,h));
      wall(well,14.6,y-1.05,ceiling-y+1.05);
      wall(y?'metal:#5086a2':'metal:#88644c',14.56,y+.13,ceiling-y-.65);
      if (y) {
        const low = i%2 ? a : c, high = i%2 ? c : a;
        b.quad('glass:#bdedff',ring(low,14.54,y+.18),ring(high,14.54,y+1.79),
          ring(high,14.54,y+3.46),ring(low,14.54,y+3.46));
        b.rod(steel,ring(low,14.53,y+.18),ring(high,14.53,y+1.79),.021,.021,5);
      }
      wall('glass:#9ac5d8',14.52,y+.1,ceiling-y-.56);
      const post = ring(a,14.51);
      box(gun,post[0],y,post[2], .06,ceiling-y,.06);
      wall(gun,14.5,ceiling-.55,.09);
      wall('glow:#f9deb4',14.49,ceiling-.46,.035);
      if (wing) {
        wall(white,10.35,y-1.05,1.05);
        wall(shade,10.34,y-1.05,.065);
        wall(rail,10.37,y,.088);
        wall('glass:#90bed4',10.37,y+.088,.97);
        b.rod(steel,ring(a,10.37,y+1.075),ring(c,10.37,y+1.075),.034,.034,8);
        b.rod(rail,ring(a,10.37,y+.06),ring(a,10.37,y+1.05),.012,.012,5);
      }
      if (i%2===0 && wing) {
        const [u,,v] = ring(mid,10.94);
        b.disc(gun,u,v,ceiling-.024,.133,.133,.023,12);
        b.disc(light,u,v,ceiling-.03,.091,.091,.008,12);
      }
      if ([5,11].includes(Math.floor(Math.abs(i+.5)))) {
        const [u,,v] = ring(mid,11.76);
        b.disc('#72726d',u,v,y+.001,.61,.61,.004,20);
        b.disc(white,u,v,y,.44,.44,ceiling-y,24);
        b.disc(rail,u,v,y,.46,.46,.104,20);
        b.disc('metal:#ac8967',u,v,ceiling-.068,.56,.56,.068,20);
        b.disc(light,u,v,ceiling-.074,.51,.51,.009,20);
      }
    }
  }
}
