// Palladium's store directory panorama (upper left), and the wider atrium view.
// The return is on the inside of the L on https://palladiummall.com/wp-content/uploads/2022/11/2M-06.png
export const section = {
  title: 'LC Waikiki · mezzanine corner windows', fa: 'ویترین‌های کنج ال‌سی وایکیکی، نیم‌طبقه دوم',
  photos: [
    'https://palladiummall.com/wp-content/uploads/2023/06/Palladiummall_stores_2.webp',
    'https://palladiummall.com/wp-content/uploads/2025/01/Palladiummall_inside1403.jpg'
  ],
  observed: 'Glazing turns beside a white-veined black pier. Two tiers of hanging clothes include a dark top with an orange band, prints, olive and camel pieces and short shoe shelves. Pale sage and dark outfits overlap in front of folded stock. Blue lettering sits on stepped cream fascia.',
  estimated: 'Seen obliquely from below. Bay widths, fascia projection, separation of the two display forms, clothing cuts and the feet and bases hidden by the balcony are approximations. The shop beyond is shortened.',
  camera: [3.06, 1.64, 4.32], target: [-0.13, 1.81, 0.36]
};

export function draw(b, sign) {
  const shell = 'plaster:#f3ecdf', milk = '#fff9ee', steel = 'metal:#cbc6b9', trim = 'metal:#524b46';
  const light = 'glow:#fff1d2', ink = 'fabric:#212634', orange = 'fabric:#ed8420', sand = 'fabric:#cfa573';
  const navy = 'fabric:#242f4c', leaf = 'fabric:#a8b8a1', shoe = '#2c292b', glass = 'glass:#c8e3e5';
  const box = b.box.bind(b), sides = [-1, 1];
  // Travertine walk, black stone border and the cut return of the atrium pier.
  box('stone:#b9ae9d', 1, -.14, .5, 8, .13, 8);
  for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++)
    b.floor((i + j) % 3 ? 'stone:#e2dace' : 'stone:#dcd3c4', -2.6 + .8*i, -3.1 + .8*j, .797, .797, 0);
  box('stone:#211f21', .56, .001, .092, 4.22, .012, .18);
  box('stone:#211f21', -1.31, .001, 1.39, .18, .012, 2.42);
  box('stone:#241f20', -2.14, 0, 3.11, 1.52, 4.96, 1.02);
  for (let j = 0; j < 13; j++) for (let i = 0; i < 12; i++) {
    const vein = (k, h) => [-1.378, .26+.294*j + (.05*Math.sin(4*j)+.016)*k + .047*Math.sin(2*k+j) + h, 3.62 - k*.085];
    b.quad(j % 4 === 1 ? '#dfd6c6' : '#675853', vein(i, 0), vein(i+1, 0), vein(i+1, .002), vein(i, .009));
  }
  box(shell, -2.74, 0, -.4, .14, 2.86, 6);
  box(shell, .96, 0, -3.34, 7.6, 2.86, .15);
  box(shell, 4.72, 0, -1.64, .12, 2.86, 3.3);
  box(shell, .98, 2.86, -1.55, 7.68, .18, 3.72);
  box(shell, -2.02, 2.86, 1.455, 1.68, .18, 2.29);
  // Recesses between projecting fascia courses turn with the glazing.
  for (const [y, h, lip, key] of [[3.04,.11,.26,milk],[3.15,.048,.22,'metal:#ab8050'],
    [3.198,.23,.3,shell],[3.428,.65,.39,shell],[4.078,.072,.41,trim],[4.15,.81,.27,shell]]) {
    box(key, .98, y, (lip-3.41)/2, 7.68, h, 3.41+lip);
    box(key, -2.13+lip/2, y, (lip+2.6)/2, 1.46+lip, h, 2.6-lip);
  }
  sign(.22, 3.696, .406, 2.13, .394, '', 'LC WAIKIKI', 'transparent', '#ecf4ff');
  sign(.229, 3.706, .428, 2.11, .38, '', 'LC WAIKIKI', 'transparent', '#2029d4');
  for (const y of [0, 2.803]) {
    box(steel, .59, y, 0, 3.98, .057, .065);
    box(steel, -1.4, y, 1.3, .065, .057, 2.6);
    box(trim, .59, y+.018, .033, 3.98, .009, .004);
  }
  b.quad(glass, [-1.4,.05,2.6], [-1.4,.05,0], [-1.4,2.81,0], [-1.4,2.81,2.6]);
  b.quad(glass, [-1.4,.05,0], [2.58,.05,0], [2.58,2.81,0], [-1.4,2.81,0]);
  for (const x of [-1.4, 1.22, 2.58]) {
    box(x > 2 ? steel : '#91a5a0', x, 0, 0, x > 2 ? .085 : .012, 2.86, .022);
    for (const y of [.045,2.733]) box(steel, x, y, .006, .073, .082, .049);
  }
  for (const x of [-1.96, -.4, 1.38, 3.38]) for (const z of [-2.64, -.83, 1.74]) {
    if (z > 0 && x > -1) continue;
    b.disc(steel, x, z, 2.838, .11, .11, .023);
    b.disc(light, x, z, 2.832, .083, .083, .007);
  }
  for (const z of [-1.95, -.28]) {
    box(trim, .96, 2.836, z, 6.4, .025, .042);
    for (const x of [-1.32, -.18, .96, 2.1, 3.24]) {
      b.rod(steel, [x,2.84,z], [x,2.73,z], .016);
      b.rod(milk, [x,2.75,z], [x-.06,2.62,z-.045], .048, .067, 10);
      b.rod(light, [x-.06,2.62,z-.045], [x-.064,2.611,z-.048], .055, .055, 10);
    }
  }

  // A local shoulder frame lets the rack garments face out of the side pane.
  function frame(x, y, z, yaw) {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    return (u,v,d) => [x+c*u+s*d, y+v, z+c*d-s*u];
  }
  function drape(p, fabric, length, depth) {
    const rows = [[.074,0,.54],[.202,.066,.83],[.213,.21,1],[.181,.5,.89],[.225,.82,1.09],[.236,1,1.14]];
    const hem = ([w,t,r], i) => {
      const a = i*Math.PI/10, fold = Math.sin(7*a+.4)*t;
      return p((w+.012*fold)*Math.cos(a), -length*t+.012*fold, (depth*r+.012*fold)*Math.sin(a));
    };
    for (let i = 0; i < 20; i++) for (let j = 1; j < rows.length; j++)
      b.quad(fabric, hem(rows[j-1],i), hem(rows[j-1],i+1), hem(rows[j],i+1), hem(rows[j],i));
  }
  // Wall standards, face-out hang rails and a stack of spares behind each sample.
  for (const z of [.055, .875, 1.7, 2.53]) box(steel, -2.638, .09, z, .045, 2.6, .036);
  for (const y of [.11, 1.38, 2.58]) {
    box(milk, -2.315, y, 1.3, .71, .042, 2.52);
    box(light, -1.98, y-.014, 1.3, .018, .014, 2.44);
  }
  for (const [z,y,key,len,print] of [[2.06,2.34,ink,.68,0],[1.3,2.34,'fabric:#797a58',.61,0],
    [2.06,1.15,ink,.75,1],[1.3,1.15,navy,.76,2],[.46,1.15,sand,.91,0]]) {
    const p = frame(-1.89, y, z, Math.PI/2);
    b.rod(steel, p(0,.143,-.77), p(0,.143,.05), .017);
    b.rod(trim, p(0,.15,0), p(0,.014,0), .009);
    for (let k = 1; k < 6; k++) {
      const shade = k % 3 ? key : 'fabric:#8a796a', d = -.113*k;
      box(shade, -1.89+d, y-len+.01*k, z, .103, len-.066-.01*k, .435);
      for (const s of sides) b.rod(shade,p(.19*s,-.092,d),p(s*.249,-.48,d),.067,.049,7);
    }
    drape(p, key, len, .063);
    for (const s of sides) {
      b.rod(trim, p(0,.025,0), p(s*.206,-.058,0), .012);
      b.rod(key, p(s*.181,-.102,0), p(s*.264,-.53,.022), .081, .054, 9);
      b.rod(key, p(s*.263,-.505,.022), p(s*.264,-.56,.022), .06);
    }
    if (key === ink && !print) box(orange, -1.813, y-.574, z, .011, .145, .39);
    if (key === sand) for (const s of sides) {
      b.quad('#e8c294', p(0,-.28,.074), p(.146*s,-.089,.066), p(.063*s,.006,.053), p(0,-.19,.079));
      for (let i = 0; i < 3; i++) b.disc(trim, -1.817, z+s*.068, y-.32-.137*i, .014, .014, .024, 8);
    }
    if (!print && key !== ink) box(milk, -1.805, y-.204, z-.04, .008, .091, .051);
    if (print) for (let i = 0; i < 40; i++) {
      const u = .15*Math.sin(17*i), v = -.09-.0156*i, d = .077-.83*u*u;
      b.quad([orange,'#eec576',print === 1 ? '#c4591c' : '#a35977'][i%3],
        p(u-.021,v,d), p(u,v+.017,d), p(u+.022,v-.008,d), p(u-.01,v-.034,d));
    }
  }
  for (const y of [1.71,2.06,2.41]) {
    box(milk, -2.26, y, .46, .71, .029, .79);
    for (const z of [.29,.63]) {
      b.disc('#4c4039', -2.07,z,y+.03,.146,.054,.03,10);
      b.ball(shoe,-2.07,y+.069,z,.143,.044,.055,8);
      b.ball(shoe,-2.14,y+.106,z,.07,.067,.053,8);
    }
  }

  // Reduced shop depth: slatwall, rails of garments and folded knit stacks.
  for (let j = 0; j < 20; j++) box('#e2d9c9', 1, j*.14, -3.24, 7.25, .133, .05);
  const stock = [leaf, 'fabric:#678596', navy, 'fabric:#ac4244', sand, milk];
  for (const x of [-1.42,.8,3.04]) {
    for (const s of sides) box(steel,x+s,0,-2.89,.038,2.36,.038);
    box('wood:#cdab84',x,2.34,-2.93,2.13,.052,.65);
    b.rod(trim,[x-1,2.2,-2.89],[x+1,2.2,-2.89],.018);
    for (let i = 0; i < 17; i++) {
      const u = x-.896+i*.112, key = stock[(Math.floor(i/3)+Math.round(x+3))%6];
      b.rod(steel,[u,2.21,-2.89],[u,2.07,-2.89],.009,.009,4);
      b.lathe(key,u,-2.89,0,[[.056,.78+.046*(i%3)],[.047,1.64],[.057,1.98],[.016,2.09],[0,2.09]],6,4.18);
      b.rod(key,[u,1.98,-2.71],[u+.018,1.39+.036*(i%4),-2.58],.063,.043,5);
    }
    if (x > 3) continue;
    for (const y of [.22,.64,1.06]) {
      box(milk,x,y,-1.95,1.92,.036,.68);
      for (let i = 0; i < 5; i++) for (let k = 0; k < 1+(5+i*3+Math.round(7*y+3*x))%5; k++) {
        const key = stock[(i+Math.round(y*5+2*x+3))%6], u = x-.74+.37*i+.011*Math.sin(k*4);
        box(key,u,y+.038+k*.058,-1.91,.331,.056,.45);
        b.rod(key,[u-.158,y+.066+k*.058,-1.688],[u+.158,y+.066+k*.058,-1.688],.028,.028,6);
      }
    }
    for (const s of sides) for (const z of [-1.67,-2.22]) box(steel,x+s*.914,0,z,.025,1.06,.025);
  }
  box('#c7beb0', 2.58, 0, -1.77, .79, 2.86, .32);
  for (let i = 0; i < 22; i++) box(milk, 2.58, i*.13, -1.593, .81, .124, .035);
  box(light, 2.58, 2.82, -1.52, .78, .025, .04);
  // The headless forms are staggered so the pale overdress crosses the dark one.
  box(trim, .04, 0, -.57, 1.74, .087, .86);
  box(milk, .04, .087, -.57, 1.81, .137, .93);
  for (const front of [false,true]) {
    const x = front ? .41 : -.36, z = front ? -.42 : -.68;
    const p = frame(x,1.838,z,front ? .42 : .16), coat = front ? leaf : navy;
    const pants = front ? ink : 'fabric:#ce5b61';
    b.disc('#bfb7aa',x,z,.224,.32,.265,.008);
    for (const s of sides) {
      const ankle = p(s*.141,-1.49,s*.078), knee = p(s*.103,-1.075,.013);
      b.rod(pants, p(s*.088,-.7,0), knee, .081,.068,12);
      b.rod(pants, knee, ankle, .074,.046,12);
      const [u,,v] = ankle;
      b.disc(shoe,u,v+.042,.232,.062,.141,.032,12);
      b.ball('#e8dfd1',u,.281,v+.042,.061,.048,.137);
      b.ball('#d4cabc',u,.31,v-.012,.062,.069,.076);
      const elbow = p(.265*s,-.36,0), wrist = p(.247*s,-.63,.081);
      b.rod(ink,p(.178*s,-.09,0),elbow,.074,.056,10);
      b.rod(ink,elbow,wrist,.059,.041,10);
      b.rod(coat,p(.176*s,-.086,0),p(.234*s,-.249,0),.09,.079,10);
      b.ball(shoe,...p(.247*s,-.688,.087),.038,.086,.038,8);
      b.rod(coat, p(.25*s,-.593,.07), wrist, .048, .045);
      b.rod(milk,p(.051*s,-.041,.087),p(.056*s,-.17,.145),.005);
      b.rod(milk,p(.056*s,-.17,.145),p(.063*s,-.274,.139),.005);
      b.rod(steel,p(.063*s,-.274,.139),p(.063*s,-.293,.139),.007);
      b.rod(coat,p(.082*s,-.454,.122),p(.157*s,-.553,.09),.009);
    }
    drape(p,coat,front ? .88 : .81,.142);
    b.disc(shoe,x,z,1.804,.062,.062,.109);
    b.lathe(coat,x,z,1.796,[[.109,0],[.09,.072],[.062,.076]],16,.91);
    b.disc(steel,x,z,1.91,.063,.063,.012);
  }
}
