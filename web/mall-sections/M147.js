// Hamgardi place 8937 (Safir Tandis), image 0718nmwdg9C.
// https://hamgardi.com/fa/Place/8937-فروشگاه-عطر-و-لوازم-آرایش-سفیر-تندیس
export const section = {
  title: 'Safir Tandis · perfume display cases', fa: 'ویترین‌های عطر سفیر تندیس',
  photos: ['https://cdn.hamgardi.com/Images/Place/20150217131/Main/Hamgardi_0718nmwdg9C.jpg'],
  observed: 'Hamgardi’s Safir Tandis photo shows eight tall black cases turning into four shorter ones. Six tiers of cartons and testers above paired doors, illuminated brand panels, a blue curving ceiling recess and the end cases reflected at right.',
  estimated: 'Historical fit-out, not a current tenant listing. Bay widths and shelf pitch scaled from the packs; wall run straightened. Artwork, small labels, stock counts and the reflected bay are simplified.',
  camera: [-3.14, 1.6, 2.73], target: [.16, 1.56, 0]
};

export function draw(b, sign) {
  const black = '#10101a', rim = 'metal:#373749', gilt = 'metal:#e2af50', nickel = 'metal:#c3c6d4';
  const brands = ['Dior', 'VIKTOR&ROLF', 'ARMANI', 'LANCÔME', 'YvesSaintLaurent', 'DIESEL'];
  const paper = { w:'#eeeaf2', p:'#e2bfc9', c:'#d9c6a5', s:'#9293ad', a:'#e59f36', b:'#29283a',
    r:'#8d302b', l:'#a38ac5', v:'#5a267f', m:'#9d3e67', t:'#846258', h:'#779baf' };
  // Carton colours, bottom to top, along the long wall and around the corner.
  const stock = ['wrwbww','cppttb','cbwbww','armllw','wbbvvv','hcswvp','wwtcwb','ppppwv',
    'wwwwwb','hpwpwb','sbbbbb','cvwpww'];
  const prints = ['#4e4016','#94934b','#dfd8cf','#eacfc9','#decfe5','#201927','#ab8431','#bf913f',
    '#837873','#839974','#9692b0','#af8d39'];

  b.box('stone:#868291', -.18,-.07,1.98, 6.48,.065,4.68);
  for (let i=0; i<8; i++) for (let j=0; j<6; j++)
    b.floor((i+j)%3 ? 'stone:#e4e0ea' : 'stone:#dddce6', 2.36-i*.72,.36+j*.72,.717,.717,0);
  b.box(black,-3.07,0,-.17,.7,2.86,.31);
  b.box(black,2.88,0,-.16,.32,2.86,.32);
  b.box(black,2.88,0,3.96,.32,2.86,.72);
  b.box(black,2.93,2.86,1.98,.26,.165,4.68);

  // Horizontal cabinet coordinates are along the case and out of its face.
  // The last, reversed group lies behind the glass as a shallow mirror image.
  for (let j=0; j<13; j++) {
    const end = j>=8, i = Math.min(j,11), w = end ? .72 : .68, top = end ? 2.48 : 2.86;
    const x = end ? (j-7.5)*w : (j-3.5)*w;
    const p = (u,y,v) => end ? [2.72-v,y,x+(j===12 ? -u : u)] : [x+u,y,v];
    const box = (k,u,y,v,a,h,d) => b.box(k,...p(u,y,v),end?d:a,h,end?a:d);
    const face = (k,u,y,v,a,h) => b.quad(k,p(u-a/2,y,v),p(u+a/2,y,v),p(u+a/2,y+h,v),p(u-a/2,y+h,v));
    box(black,0,0,-.299,w,2.86,.042);
    box('#090811',0,.015,-.152,w-.004,.56,.272);
    for (const s of [-1,1]) {
      box('#292735',s*w/4,.027,-.012,w/2-.009,.545,.022);
      box(rim,s*(w/2-.006),0,-.138,.011,top,.29);
    }
    box(black,0,1.923,-.14,w-.022,top-1.923,.286);
    face(rim,0,2.127,.004,w-.025,.006);
    if (i<6) sign(x,2.033,.008,[.36,.55,.44,.47,.55,.32][i],i===0?.139:.108,'',brands[i],'transparent','#fff8ec');
    if (i===8) for (const s of [-1,1])
      b.quad(nickel,p(-.145,2+s*.042,.005),p(.145,2-s*.042,.005),p(.145,2.012-s*.042,.005),p(-.145,2.012+s*.042,.005));

    // Recessed luminous prints with flattened flacon silhouettes and facets.
    const H = top-2.201, a = w-.137;
    face(rim,0,2.16,.005,a+.015,H+.016);
    face('glow:'+prints[i],0,2.168,.007,a,H);
    if (i===1 || i===3 || i===4) for (let k=0; k<18; k++) {
      const ray = (t,r) => p(.48*a*r*Math.sin(t),2.168+H*(.4+.38*r*Math.cos(t)),.008);
      const t = k*2.4;
      b.quad(i===4?'#753893':i===1?'#534621':'#be8699',ray(t,.14),ray(t,.7+k%3*.14),ray(t+.15,.84),ray(t+.08,.28));
    }
    const u = i===0 || i===2 ? .09 : 0, y0 = 2.168+H*.11;
    if (!end) {
      const shape = i===0 ? [[0,0],[.073,.02],[.081,.091],[.028,.29],[.013,.406],[0,.41]]
        : i===1 ? [[0,0],[.095,.02],[.134,.115],[.096,.222],[.052,.247],[0,.25]]
        : i===3 ? [[0,0],[.046,.01],[.086,.066],[.097,.208],[.021,.239],[0,.27]]
        : [[0,0],[.076,.007],[.09,.046],[.083,.236],[.05,.26],[0,.27]];
      b.lathe(i===0 || i===6 ? gilt : i===2 || i===3 ? '#e5cbaa' : black,x+u,.012,y0,shape,12,.045);
      b.ball(i===0?gilt:black,x+u,y0+(i===0?.417:.301),.012,.045,i===0?.036:.069,.005,9);
      face('#ffedb9',u-.039,y0+.048,.018,.009,.15);
      if (i) face(i===1?'#9c8c42':'#efe1d0',u,y0+.1,.019,.118,.053);
    } else {
      face('#332933',-.126,y0,.012,.093,.13);
      face('#181521',-.126,y0+.13,.012,.04,.034);
      face('#efe2ac',.077,y0+.09,.012,.209,.018);
    }

    for (let r=0; r<6; r++) {
      const y = .6+.225*r, c = stock[i][r], count = i===1 && r<5 ? 4 : 5+(i+2*r)%3;
      box(black,0,y-.027,-.137,w-.022,.027,.278);
      face(rim,0,y-.006,.003,w-.034,.006);
      face(black,0,y-.032,.016,w*.64,.04);
      face('metal:#93909f',0,y-.017,.017,.09+i%3*.028,.005);
      const L = w/2-.056, Y = y+.197;
      b.quad('glow:#8c9fc8',p(-L,Y,-.044),p(L,Y,-.044),p(L,Y,-.034),p(-L,Y,-.034));
      const pitch = (w-.074)/count;
      for (let k=0; k<count; k++) {
        const q = (k-(count-1)/2)*pitch, n = 7*i+11*r+k;
        const h = count===4 ? .123 : .115+.012*(n%5), v = -.093-.006*(n%3);
        const color = n%7===1 ? 's' : c, foil = 'brvmt'.includes(color) ? gilt : '#574961';
        box(paper[color],q,y,v-.046,pitch-.006,h,.092);
        face(foil,q,y+h*.54,v+.001,pitch*.45,.015);
        face(foil,q,y+.016,v+.001,pitch*.62,.004);
        if (n%4===0) face('#dbe75c',q+.02,y+h-.014,v+.002,.022,.011);
        if (i===1 && r>0 && r<5) {
          face(black,q,y+.055,v+.002,pitch-.006,.009);
          b.rod('#302030',p(q,y+.06,v+.003),p(q,y+.06,v+.01),.028,.025,9);
        }
      }
      if (i>3 && (i+r)%3===0) continue;
      // The unboxed testers sit forward of the stock. Tall gold necks in the
      // Dior case, round shoulders and dark stoppers in the neighbouring bays.
      const gold = i===0 && r>=4, bulb = gold || i===1 || (i+r)%4===3;
      const q = .12*((i+2*r)%3-1), [X,,Z] = p(q,y,-.046);
      const h = gold ? .155 : bulb ? .088 : .107+.012*(r%3);
      const profile = bulb ? [[.022,0],[.041,.018],[.043,.044],[.015,h*.8],[.01,h]]
        : [[.034,0],[.038,.008],[.038,h-.015],[.017,h],[.012,h]];
      const liquid = gold ? gilt : ['#d18a34','#463042','#a2b8d2','#ad5474','#342940'][r%5];
      b.lathe(liquid,X,Z,y,profile,i<4 ? 8 : 6);
      b.disc(gold ? gilt : black,X,Z,y+h,.018,.018,gold ? .025 : .033,i<4 ? 8 : 6);
      if (i<4) {
        b.disc(r%2 ? gilt : nickel,X,Z,y+h,.019,.019,.009,7);
        b.lathe('glass:#e2eafe',X,Z,y,profile.map(([R,Y])=>[R+.002,Y]),8);
        face('#ffefd1',q,y+.033,-.003,.032,.018);
      }
    }
  }
  b.quad('glass:#767589',[-.6,0,2.885],[2.72,0,2.885],[2.72,2.86,2.885],[-.6,2.86,2.885]);
  b.box(rim,2.7,0,2.881,.022,2.86,.024);
  b.box('#171721',2.847,2.496,1.22,.25,.335,1.27);
  for (let i=0; i<4; i++) b.box(rim,2.715,2.51+.019*i,1.22,.024,.008,1.14);
  b.box('glow:#a5de54',2.714,2.604,1.2,.009,.011,.032);

  // Two undulating dark soffits leave a blue-lit slot over the aisle.
  b.box('plaster:#7081b8',-.18,3.025,1.98,6.48,.06,4.68);
  for (let k=0; k<32; k++) for (const s of [-1,1]) {
    const edge = s<0 ? -.36 : 4.32;
    const pt = (i,h) => [-3.42+6.48*i/32,h,1.42+s*(.89+.31*Math.sin(.33*i+s))];
    const A = pt(k,2.86), B = pt(k+1,2.86);
    b.quad(black,A,B,[B[0],2.86,edge],[A[0],2.86,edge]);
    b.quad('glow:#304998',A,B,pt(k+1,3.025),pt(k,3.025));
  }
  for (const [x,z,y] of [[-.5,.95,3.025],[.8,1.55,3.025],[.36,2,3.025],[1.45,.17,2.86],[1.96,2.67,2.86]]) {
    b.disc(rim,x,z,y-.016,.093,.093,.016,16);
    b.disc('glow:#eef4ff',x,z,y-.02,.073,.073,.007,16);
  }
  for (const [x,z] of [[-1.75,.12],[1.83,.12],[2.43,2.52]]) {
    b.disc(nickel,x,z,2.822,.059,.059,.038,10);
    b.ball('metal:#333443',x,2.82,z,.044,.038,.044,9);
  }
}
