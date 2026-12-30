// Espriss, as built. Hooman Balazadeh / Hooba Design; photography by Parham Taghioff.
const leftTables = [.63, 1.58, 2.36, 3.09, 3.82, 4.82, 5.57], rightTables = [1.96, 4.03];
export const venue = {
  name: 'Cafe Espriss', fa: 'کافه اسپریس',
  photos: [
    'https://www.cafeyab.com/guide/cafe-espriss', // cafe-espriss-2–4, 6–15, 17, 28
    'https://www.hoobadesign.com/show.aspx?pid=41', // D01–06, D08 (before/after), D09 section; images 11, 01, 13–16
  ],
  observed: '257 Ostad Nejatollahi (Villa), Tehran, opposite the Iranian Handicrafts Organization: CaféYab pin 27 m north, ۲۵۷ beside the fluted jamb, matching Hooba street elevation. 3.85 × 7.30 × 4.15 m shop, asymmetric earthen canopy, turquoise glazed returns, louvres, illuminated folded vault, three ranks of recesses, long leather bench and floating stairs to the +2.32 m kitchen.',
  estimated: 'Historical café; CaféYab reported conversion to a handicrafts shop in 2018 (/news/cafe-espriss-dlosed). Brick courses grouped, curvature, furniture spacing and concealed stair return inferred. Kitchen enclosed; right leaf shown open for access. Flush sill and only the in-footprint edge of the paving.',
  width: 3.85, depth: 7.3, entry: .47,
  eye: [.32, -.46, .038], aim: [-.08, -4.5],
  solids: [[-1.865,-3.65,.06,3.65], [1.865,-3.65,.06,3.65], [0,-7.24,1.925,.06],
    [-1.03,-.12,.895,.12], [1.51,-.115,.415,.115], [1.125,-.73,.056,.61],
    [-1.52,-3.15,.32,2.96], ...leftTables.map(d => [-.698,-d,.588,.32]),
    ...rightTables.map(d => [1.48,-d,.346,.83]), [1.46,-5.24,.36,.33],
    [-1.55,-6.69,.32,.56], [1.56,-6.48,.3,.85], [-.13,-6.85,1.15,.44]],
};

export function draw(b, sign) {
  const box = b.box.bind(b), q = b.quad.bind(b), {sin, cos, sqrt, min, max, PI} = Math;
  const shadow = '#35221e', ebony = 'wood:#271f20', walnut = 'wood:#49332a', oak = 'wood:#725036',
    hide = 'fabric:#726154', blue = '#479da7', amber = 'glow:#ffcb72', ice = 'glow:#fff2ce',
    clay = ['#b86848','#c77c59','#bb714b','#cd815d','#b46548','#c47652'];
  const terra = i => clay[Math.floor((1 + sin(i * 35.17)) * 2.999)];
  box(walnut, 0,-.12,-3.65, 3.85,.115,7.3);
  for (let i=0; i<10; i++) box(i%3 ? 'wood:#745841':'wood:#806148', -1.7325+i*.385,-.006,-3.744,.382,.006,7.112);
  box('tile:#a16954', 0,-.01,-.095,3.85,.01,.19);
  for (let s of [-1,1]) box(shadow, s*1.8775,0,-3.65,.095,4.15,7.3);
  box(ebony, 0,0,-7.25,3.66,4.15,.1);
  box('stone:#b9ae9f', 0,4.15,-3.21,3.85,.17,8.18);
  box(shadow, 0,2.31,-.085,3.66,1.84,.11);

  // The section rolls out over the louvres, then peels away from the top right corner.
  const sat = x => min(1,max(0,x)), turn = v => v*v*(3-2*v);
  const hood = y => -.07 + .72*sat((y-2.31)/.445) + .13*sin(3.9*max(0,y-2.75)) + .29*sat((y-3.93)/.22);
  const edge = y => .28 + sqrt(max(0,.88**2-(y-1.88)**2));
  const reach = (x,y) => -.003 + max(0,hood(y)+.003)*(1-turn(sat((x-.91+.91*sat((y-2.68)/1.32))/1.015)));
  box(ebony,-.39,2.275,-.115,3.04,.045,.195);
  for (let i=0; i<16; i++) {
    const h=2.313+i*.028, w=edge(h)+1.922, d=hood(h)+.218;
    box(ebony,w/2-1.922,h,-.2+d/2,w,.016,d);
  }
  box(shadow,1.54,0,-.13,.77,2.33,.115);
  for (let i=0; i<12; i++) box('#884a32',1.899,2.305,.038+i*.073,.05,1.845,.06);
  for (let i=0; i<55; i++) {
    const x=-1.925+i*.07;
    if (i>=44) box(terra(i),x+.027,0,-.047,.054,2.316,.088);
    for (let j=-8; j<18; j++) {
      const y=2.756+min(j,8)*.055+max(0,j-8)*.0954, h=j<8?.055:.0954;
      if (j<0 && x+.035<edge(y+h)) continue;
      const l=reach(x,y), r=reach(x+.07,y), u=reach(x,y+h), v=reach(x+.07,y+h);
      if (j<0 || !i || (i>=25 && (i-25)%3===0)) {
        const t=x+(j<0?.07:!i?1.75:.21);
        q(shadow,[x,y,l-.061],[t,y,reach(t,y)-.061],[t,y+h,reach(t,y+h)-.061],[x,y+h,u-.061]);
      }
      const z=reach(x+.025,y+h/2), a=[x,y,z], c=[x+.053,y,z], e=[x+.053,y+h-.002,z], f=[x,y+h-.002,z];
      q(terra(i+3.1*j),a,c,e,f);
      q(blue,c,[c[0],y,r-.062],[c[0],y+h,v-.062],e);
      if (j<9 || j>=16) q('#834b37',a,c,[c[0],y,r-.062],[x,y,l-.062]);
      if (!i) q('#a55b40',a,f,[x,y+h,-.08],[x,y,-.08]);
    }
    b.floor(terra(i+1),x+.033,.403,.066,.949,4.147);
  }
  // Cyan espresso cup and the two separate rows of dark cut lettering.
  for (const [k,d] of [[ebony,.718],['glow:#20bfd1',.741]]) {
    for (let j=0; j<2; j++) box(k,-1.503,3.817+.138*j,d,.284,j?.091:.116,d>.73?.009:.04);
    const p = i => [-1.64-.095*sin(i*PI/6),3.951+.092*cos(i*PI/6),d];
    for (let i=0; i<6; i++) b.rod(k,p(i),p(i+1),d>.73?.021:.026,undefined,5);
  }
  sign(-1.138,3.912,.727,.43,.224,'کافه','','transparent','#211c1a',0);
  sign(-1.329,3.628,.727,.843,.242,'اسپریس','','transparent','#211c1a',0);

  // Folded back right leaf, round head and fixed slatted light to the left.
  box(ebony,-1.741,0,-.123,.352,2.32,.206);
  for (let h=.03; h<2.32; h+=.05) q('#58463a',[-1.917,h,-.018],[-1.565,h,-.018],[-1.565,h+.004,-.018],[-1.917,h+.004,-.018]);
  for (let x of [-.178,1.125]) box(ebony,x,0,-.119,.061,2.291,.17);
  box(ebony,1.121,0,-1.318,.067,2.265,.042);
  q('glass:#a99f92',[-1.569,.02,-.16],[-.184,.02,-.16],[-.184,2.26,-.16],[-1.569,2.26,-.16]);
  q('glass:#a99f92',[1.146,.02,-.14],[1.146,.02,-1.31],[1.146,2.26,-1.31],[1.146,2.26,-.14]);
  for (let i=0; i<24; i++) {
    const y=.034+.096*i;
    box(ebony,-.871,y,-.086,1.411,.022,.081);
    box(ebony,1.111,y,-.729,.065,i===11?.063:.022,1.17);
  }
  for (let i=0; i<7; i++) {
    const y=1.924+.05*i, w=.03+.31*(1-cos((i+1)*PI/14));
    box(ebony,1.144-w/2,y,-.133,w,.05,.13);
  }
  for (let i=0; i<17; i++) b.floor(ice,i<6?-1.57+i*.46:1.19+(i-6)*.07,-.013,.025,.02,.004);
  for (let j=1; j<46; j++) q('#855139',[1.16,j*.05,-.001],[1.924,j*.05,-.001],[1.924,j*.05+.002,-.001],[1.16,j*.05+.002,-.001]);

  // Brick-lined double-height well. Four faces share the same shrinking rounded
  // perimeter. The offset pattern picks out the Plexiglas inserts between bricks.
  for (const [side,n,m] of [[0,41,23],[1,33,23],[2,39,7],[3,40,6]]) {
    const p = (i,j,r=0) => {
      const t=j/m, v=2*i/n-1, a=[v,1,-v,-1][side], c=[-1,v,1,-v][side];
      const roll=.17*t**1.8, y=2.18+t*1.88;
      return [-.32*t+(1.79-.5*t-.35*t**4-r)*a*(1-roll*c*c),
        y,-1.846+.154*t+(1.656-.28*t**.4-.45*t**5-r)*c*(1-roll*a*a)];
    };
    for (let j=0; j<m; j++) {
      for (let i=0; i<n; i+=8) {
        const k=min(n,i+8);
        q(shadow,p(i,j),p(k,j),p(k,j+1),p(i,j+1));
      }
      for (let i=0; i<n; i++) {
        const d=side>1?.039:.029+.028*((i+j)%2), k=i+.755;
        const a=p(i,j,d), c=p(k,j,d);
        q(terra(i*.77+j*1.34),a,c,p(k,j+.978,d),p(i,j+.978,d));
        if (d>.04) q('#87513d',a,c,p(k,j),p(i,j));
        if (side===3) q(blue,c,p(k,j),p(k,j+1),p(k,j+1,d));
        if (side<2 && ((2*i-n)/(.96*n))**2+((2*j-m)/(.951*m))**2<1 && (i+j)%2)
          q(ice,p(k,j,.05),p(i+.958,j,.05),p(i+.958,j+.98,.05),p(k,j+.98,.05));
      }
    }
  }
  box(shadow,0,4.09,-1.84,3.7,.06,3.5);
  for (let i=0; i<26; i++) {
    const x=-1.257+i*.075;
    b.floor(terra(i),x,-1.692,.057,1.872,4.062);
    if (i%2) for (let j=0; j<3; j++) b.floor(ice,x,-1.18-j*.56,.019,.02,4.059);
  }

  // Low underside of the kitchen: long channels stepping down to the dining room.
  box(shadow,0,2.198,-5.007,3.68,.122,2.99);
  box(shadow,0,2.32,-3.58,3.66,1.83,.12);
  for (let i=0; i<51; i++) {
    const x=-1.78+i*.07;
    for (const [h,z,d] of [[2.165,-3.64,.39],[2.125,-3.97,.27],[2.09,-5.306,2.402]]) {
      b.floor(terra(i),x,z,.053,d,h);
      q('#995540',[x-.027,h,z+d/2],[x+.027,h,z+d/2],[x+.027,h+.048,z+d/2],[x-.027,h+.048,z+d/2]);
    }
  }
  for (let s of [-1,1]) {
    const x=s*1.768, y=s>0?0:1;
    for (let i=0; i<87; i++) {
      const z=-.233-i*.07, h=i<47?2.185:2.115;
      q(terra(i*1.42),[x,y,z],[x,y,z+.052],[x,h,z+.052],[x,h,z]);
      q(s>0?'#87462e':blue,[x,y,z+.052],[s*1.83,y,z+.052],[s*1.83,h,z+.052],[x,h,z+.052]);
    }
    for (let h=y+.05; h<2.11; h+=.05) {
      const u=x-s*.0015;
      q('#864e37',[u,h,-.181],[u,h,-6.25],[u,h+.002,-6.25],[u,h+.002,-.181]);
    }
    for (let i=0; i<6; i++) {
      const z=-3.644-i*.464;
      box(amber,s*1.745,1.893,z,.05,.197,.038);
      box('metal:#c48a45',s*1.731,1.865,z,.08,.036,.066);
    }
  }
  // Illuminated brick niches: seven large, eight medium and nine small.
  for (let j=0; j<3; j++) {
    const y=[1.007,1.36,1.656][j], h=.353-j*.057, w=.42-j*.07, d=w*(7+j);
    box(terra(j),-1.715,y,-.2-d/2,.112,.05,d+.046);
    box(amber,-1.711,y+.051,-.2-d/2,.049,.012,d);
    for (let i=0; i<=7+j; i++) {
      const z=-.2-i*w;
      box(terra(i+j),-1.715,y+.05,z,.108,h-.05,.049);
      q(blue,[-1.709,y+.05,z+.025],[-1.661,y+.05,z+.025],[-1.661,y+h,z+.025],[-1.709,y+h,z+.025]);
    }
  }
  box(oak,-1.714,1.895,-1.46,.11,.05,2.57);
  box(amber,-1.744,1.003,-4.65,.043,.017,3);

  // Panelled service end, dumbwaiter at left, lit cantilever treads.
  for (let j=0; j<43; j++) {
    const h=j*.053;
    q(j%4?walnut:'wood:#513930',[-1.82,h,-7.157],[1.82,h,-7.157],[1.82,h+.051,-7.157],[-1.82,h+.051,-7.157]);
  }
  for (let s of [-1,1]) box(walnut,s*1.552,0,-6.683,.522,2.15,1.03);
  box('#161313',-1.287,.766,-6.652,.014,.789,.596);
  box(oak,-1.26,.733,-6.652,.105,.034,.633);
  for (let i=0; i<11; i++) {
    const x=.659-i*.219, y=.21+i*.211;
    box(ebony,x,y-.078,-6.8,.181,.078,.796);
    b.floor(amber,x,-6.476,.075,.126,y-.081);
    b.floor(oak,x,-6.795,.18,.784,y+.002);
  }
  box(walnut,1.434,0,-5.237,.679,1.152,.654);
  box('glass:#b3b0a5',1.091,.083,-5.237,.009,.752,.534);
  for (let i=0; i<3; i++) {
    const x=1.243+i*.175;
    b.lathe('#167f96',x,-5.111,1.151,[[.045,0],[.063,.118],[0,.118]],8);
    for (let j=0; j<6; j++) b.rod(j%2?'#436035':'#73864a',[x,1.259,-5.111],[x+.08*sin(j),1.335+.054*cos(j),-5.111+.065*cos(j)],.021,.001,4);
  }

  for (let i=0; i<4; i++) {
    const z=-.943-i*1.47;
    box(ebony,-1.487,0,z,.51,.352,1.456);
    box(hide,-1.474,.126,z,.571,.345,1.46);
    box('fabric:#594838',-1.691,.469,z,.146,.543,1.46);
  }
  // Curved backs sweep around the upholstered seats; low square pedestal plates.
  function chair(x,z,s) {
    const at=(u,h,d) => s?[x+u,h,z+d*s]:[x+d,h,z+u];
    for (let u of [-.175,.175]) for (let d of [-.175,.175]) b.rod(walnut,at(u,0,d),at(u,.418,d),.016,.025,4);
    box(walnut,x,.392,z,.421,.042,.418);
    box(hide,x,.433,z,.416,.047,.414);
    const p=(j,k) => {
      const u=j/3-1, t=1-u**6;
      return at(.21*u,[.43,.797+.072*t,.822+.069*t,.798+.072*t,.431][k],.19-.069*u*u+[0,.062,.032,0,-.05][k]);
    };
    for (let j=0; j<6; j++) for (let k=0; k<4; k++) q(k===1?'fabric:#8a7766':hide,p(j,k),p(j+1,k),p(j+1,k+1),p(j,k+1));
    for (let j of [0,6]) q(hide,p(j,0),p(j,1),p(j,3),p(j,4));
  }
  function table(x,z,w,d) {
    box('metal:#52372e',x,.002,z,.395,.016,.372);
    box(walnut,x,.018,z,.146,.679,.152);
    box(oak,x,.692,z,w,.071,d);
    b.lathe('glass:#40a5ae',x,z,.764,[[.028,0],[.043,.089]],8);
    b.disc(ice,x,z,.769,.022,.022,.024,7);
  }
  for (let d of leftTables) { table(-.923,-d,.701,.597); chair(-.373,-d,0); }
  for (let d of rightTables) { table(1.448,-d,.588,.523); for (let s of [-1,1]) chair(1.465,-d+s*.562,s); }
}
