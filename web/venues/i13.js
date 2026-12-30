// The door cuts across the corner. U and V run along the two shop windows.
const { sin, cos, PI, SQRT1_2: r } = Math;
const room = (u, y, v) => [(u - v) * r, y, (2.1 - u - v) * r];
const left = (v, y, u) => room(u, y, v);
const front = (x, y, z) => [x, y, z];
const both = [-1, 1];
const solids = [];
function block(u, v, w, d) {
  const n = Math.ceil(Math.max(w, d) / .42);
  const h = (Math.min(w, d) + Math.max(w, d) / n) * r / 2;
  for (let i = 0; i < n; i++) {
    const t = (i + .5) / n - .5;
    const [x,,z] = room(u + (w > d ? w * t : 0), 0, v + (w > d ? 0 : d * t));
    solids.push([x, z, h, h]);
  }
}
for (const [u,v,w,d] of [[5.25,.18,6.3,.36], [4.2,8.31,8.4,.18]]) {
  block(u,v,w,d); block(v,u,d,w);
}
for (const s of both) solids.push([1.13*s,-.2,.35,.2], [.786*s,-.57,.14,.42]);
for (const a of [[7.37,2.52,1.66,4.35], [5.09,3.67,2.21,1.86],
  [1.32,3.54,1.68,.78], [2.679,.6,.35,.35], [.56,2.29,.35,.35]]) block(...a);
const windowSeats = [3.435,5.304];
for (const u of windowSeats) {
  block(u,1.321,1.58,.5); block(u,1.321,.5,1.58);
}
const [sx,,sz] = room(6.97,0,5.75);
solids.push([sx,sz,1.035,1.035], [1.27,-.53,.28,.065]);

export const venue = {
  name: 'AM:PM Cafe', fa: 'کافه AM:PM',
  photos: ['https://balad.ir/p/3zMe12M2vK4KwY/gallery'], // poi_photo-3421218 (corner), poi_photo-3421211 (room)
  observed: 'No. 231 Iranshahr, Tehran, within 5 m of the pin. AM:PM fascia and Yeganeh street plate in the corner view. Black panel doors, patterned window planters, hours on the return; matching glazing and decals inside, checker floor, open spiral stair, wheel lights and 11:11 machine print.',
  estimated: 'Scaled from the double door and seating. Doors swung inward for passage; threshold leveled. Stair and gallery are visual only. Rear extent, tables outside the camera view and blind heights approximate; upper building truncated.',
  width: 11.9, depth: 10.4, entry: 0, eye: [-.64,5.7,.145], aim: [0,-.8], solids
};

export function draw(b, sign) {
  const ivory = 'plaster:#f3f0e5', trim = '#fffdf1', iron = 'metal:#1b191d', door = 'wood:#141619';
  const oak = 'wood:#bc8553', grey = 'fabric:#939396', chalk = 'stone:#ede9e0', ink = '#111325';
  const rod = (k,a,c,d=.012,n=5) => b.rod(k,a,c,d,d,n);
  const chain = (k,pts,d) => pts.slice(1).forEach((p,i) => rod(k,pts[i],p,d,4));
  const quad = (k,pts) => b.quad(k,...pts);
  function prism(k, pts, h) {
    const top = pts.map(([x,y,z]) => [x,y+h,z]);
    quad(k,pts); quad(k,top);
    pts.forEach((p,i) => { const j=(i+1)%4; b.quad(k,p,pts[j],top[j],top[i]); });
  }
  function box(p,k,x,y,z,w,h,d) {
    prism(k, [[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j]) => p(x+i*w/2,y,z+j*d/2)),h);
  }
  function rect(p,k,x,y,z,w,h) {
    b.quad(k,p(x-w/2,y,z),p(x+w/2,y,z),p(x+w/2,y+h,z),p(x-w/2,y+h,z));
  }
  function dot(p,k,x,y,z,a,half=false) {
    const pt = i => p(x+a*cos(i*PI/4),y+a*sin(i*PI/4),z);
    if (half) for (const i of [-3,-1]) b.quad(k,pt(i),pt(i+1),pt(i+2),p(x,y,z));
    else for (let i=1;i<7;i+=2) b.quad(k,pt(0),pt(i),pt(i+1),pt(i+2));
  }
  // Bevels, including the raised mouldings on both sides of each door leaf.
  function bevel(p,k,x,y,z,w,h,t,d) {
    const ring = i => [[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v]) => p(x+u*(w/2-t*i),y+h/2+v*(h/2-t*i),z+d*i));
    const a=ring(0), c=ring(1);
    for (let i=0;i<4;i++) b.quad(k,a[i],a[(i+1)%4],c[(i+1)%4],c[i]);
  }
  // The cut slab, then the square building above the chamfered shopfront.
  function deck(k, y, h, cut) {
    prism(k,[room(0,y,cut),room(0,y,8.4),room(8.4,y,8.4),room(8.4,y,cut)],h);
    prism(k,[room(0,y,cut),room(cut,y,0),room(8.4,y,0),room(8.4,y,cut)],h);
  }
  deck(chalk,-.14,.14,2.1);
  quad('metal:#1c1e20',[room(0,4.84,2.1),room(0,4.84,8.4),room(8.4,4.84,8.4),room(8.4,4.84,2.1)]);
  quad('metal:#1c1e20',[room(0,4.84,2.1),room(2.1,4.84,0),room(8.4,4.84,0),room(8.4,4.84,2.1)]);
  deck('metal:#ecece4',5,1.28,.43); deck('metal:#495e79',6.28,1.36,.43);
  for (let i=0;i<24;i++) for (let j=0;j<24;j++) if (i+j>=5 && (i+j)%2) {
    const t=(a,c) => room((i+a)*.35,.002,(j+c)*.35);
    b.quad('stone:#242426',t(1,1),t(0,1),i+j===5?t(.5,.5):t(0,0),t(1,0));
  }
  // Wide asymmetric letters. The top of the colon is a sliced disc, repeated on the planters.
  function logo(p,x,y,z,h,relief) {
    const paint = (k,depth) => {
      const q = (u,v) => p(x+(u-3.1)*h,y+(v-.5)*h,z+depth);
      const shape = (...a) => quad(k,a.map(v=>q(...v)));
      for (const s of both) {
        const point = (u,v) => [.66+s*u,v];
        shape(point(.66,0),point(.26,0),point(-.115,1),point(.19,1));
      }
      shape([.29,.17],[1.04,.17],[.94,.431],[.36,.431]);
      for (const m of [2.11,5.5]) for (const s of both) {
        const a = (u,v) => [m+s*u,v];
        shape(a(.67,0),a(.315,0),a(.315,1),a(.67,1));
        shape(a(-.091,.08),a(.095,.08),a(.65,1),a(.35,1));
      }
      dot(p,k,x-.01*h,y-.20*h,z+depth,.198*h);
      dot(p,k,x-.01*h,y+.23*h,z+depth,.198*h,true);
      shape([3.56,0],[3.92,0],[3.92,1],[3.56,1]);
      for (let i=-3;i<3;i++) {
        const a=(j,t) => [4.16+t*cos(j*PI/6),.637+t*sin(j*PI/6)];
        shape(a(i,.363),a(i+1,.363),a(i+1,.115),a(i,.115));
      }
      for (const v of [.274,.752]) shape([3.915,v],[4.16,v],[4.16,v+.248],[3.915,v+.248]);
    };
    if (relief) paint('#080b0f',.006);
    paint('#fffef3',relief ? .049 : 0);
  }
  b.box('metal:#151a20',0,4.02,-.16,4.2*r,.98,.32);
  logo(front,0,4.52,0,.378,true);
  const fascia = room(-.022,4.49,5.14);
  sign(...fascia,3.87,.57,'','08:08 AM - 11:11 PM','transparent','#ffffff',-PI/4);
  // Sidelights, hinged leaves and black planters with a brass foot.
  b.box(door,0,3.055,-.215,1.69,.06,.105);
  b.box(chalk,0,.003,-.117,1.615,.014,.234);
  for (const z of [-.066,-.175]) b.box(iron,0,.017,z,1.615,.004,.015);
  rect(front,'glass:#729084',0,3.115,-.217,2.34,.905);
  rect(front,'fabric:#dfdeca',0,3.12,-.24,2.34,.9);
  for (const s of both) {
    const leaf=(x,y,z) => [s*(.79-.09*x+.996*z),y,-.21-.996*x-.09*z];
    box(leaf,door,.39,.01,0,.78,3.045,.076);
    for (const f of both) {
      for (const [y,h] of [[.23,.59],[.91,1.33],[2.33,.58]]) {
        bevel(leaf,'wood:#2b292a',.39,y,.038*f,.56,h,.032,.029*f);
        bevel(leaf,door,.39,y+.032,.067*f,.496,h-.064,.038,-.029*f);
        bevel(leaf,'wood:#272729',.39,y+.098,.038*f,.365,h-.196,.018,.016*f);
      }
      rod(iron,leaf(.705,.92,.11*f),leaf(.705,1.76,.11*f),.016);
      for (const y of [1.01,1.67]) rod(iron,leaf(.705,y,.11*f),leaf(.705,y,0),.014);
    }
    b.box(ivory,s*.82,0,-.205,.07,3.06,.22);
    rect(front,'glass:#738e82',s,0,-.215,.31,3.12);
    b.box(chalk,s,.002,-.145,.32,.165,.29);
    b.box(ivory,s*1.308,0,-.2,.333,4.02,.35);
    for (const [y,h] of [[.274,.432],[.94,2.81]]) {
      bevel(front,trim,s*1.308,y,-.024,.246,h,.013,.021);
      bevel(front,'#cbc7b8',s*1.308,y+.013,-.003,.22,h-.026,.017,-.021);
    }
    for (const y of [.205,.758,.797,3.895]) b.box(trim,s*1.308,y,-.106,.35,.034,.212);
    b.disc('metal:#b99a5c',s,-.165,.167,.112,.112,.03,10);
    b.lathe(iron,s,-.165,.197,[[.117,0],[.151,.49],[.147,.535]],12);
    for (let j=0;j<9;j++) b.ball(j%3?'#28522c':'#47743b',s+.088*cos(j*2.4),.79+.085*sin(j*4),-.167+.056*sin(j*2.4),.103,.114,.09,5);
  }
  for (const p of [room,left]) {
    const right = p===room, pier = right?4.13:4.85;
    box(p,ivory,4.2,0,8.31,8.384,4.84,.18);
    box(p,right?'metal:#1f2938':'metal:#273a56',5.245,4.02,.142,6.29,.98,.284);
    box(p,trim,4.42,6.225,.041,7.96,.07,.092);
    for (let i=1;i<=8;i++) {
      const x=i*1.005;
      rect(p,'#777979',x,5,-.002,.012,1.23);
      box(p,trim,x,6.288,.018,.047,1.352,.058);
    }
    for (const x of [2.235,pier,8.22]) {
      const w=x===pier?.387:.27;
      box(p,ivory,x,0,.195,w,4.02,.37);
      for (const y of [.192,.75,.793,3.92]) box(p,trim,x,y,.191,x===2.235?w:w+.027,.033,.382);
      bevel(p,'#c7c3b4',x,.9,.009,w-.085,2.89,.021,-.009);
      bevel(p,trim,x,.266,.009,w-.069,.43,.021,-.009);
      if (x!==8.22) {
        rect(p,'glow:#ffd99c',x,1.99,.387,.058,.99);
        rod(iron,p(x,1.99,.419),p(x,2.98,.419));
        rod(iron,p(x,2.68,.38),p(x,2.68,.431),.025);
      }
      if (right && x===pier) {
        rect(p,'#dcd3bd',x,1.306,.383,.344,.586);
        for (const i of [0,1]) dot(p,iron,x,1.475+i*.221,.386,.092,!!i);
      }
    }
    for (const [l,a] of [[2.365,pier-.19],[pier+.19,8.089]]) {
      const m=(l+a)/2, w=a-l;
      rect(p,'glass:#608475',m,.7,.246,w,3.33);
      box(p,ivory,m,0,.186,w,.73,.347);
      box(p,trim,m,.225,.176,w,.037,.348);
      box(p,trim,m,.73,.218,w,.026,.419);
      const count=Math.round(w/.081);
      for (let j=0;j<6;j++) for (let i=0;i<count;i++)
        dot(p,ink,l+w*(i+.5)/count,.302+j*.078,.009,.039,sin(i*3.1+j*19.5+i*j)>.28);
      box(p,'#234729',m,.755,.119,w,.162,.17);
      for (let i=0;i<w*17;i++) {
        const x=l+.028+i*(w-.08)/Math.ceil(w*17);
        const y=.953+.044*sin(i*4);
        for (const s of both) b.quad(i%3?'#356031':'#507537',p(x,.781,.04),p(x+.053,.82,.16),p(x+.08*s,y,.077),p(x+.061*s,y+.025,.045));
      }
      const n = right && l>3 ? 2:1;
      for (let j=0;j<n;j++) {
        const x=l+w*(j+.5)/n, y=right?2.685+j*.11:3.26;
        if (j) box(p,iron,m,.756,.248,.021,3.264,.025);
        rect(p,'fabric:#e6dfc7',x,y,.318,w/n-.04,4.02-y);
        rod(trim,p(x-w/n/2,y,.318),p(x+w/n/2,y,.318),.016);
        rod(trim,p(x-w/n/2,3.975,.324),p(x+w/n/2,3.975,.324),.037);
        bevel(p,trim,x,.093,.361,w/n-.149,.553,.025,.018);
      }
      if (l<3) {
        const q=right?p:(x,y,z) => p(2*m-x,y,z);
        logo(q,m,2.255,.241,.205,false);
        for (const [x,y,t] of [[0,1.8,.107],[.419,1.423,.101],[-.264,2.615,.072]]) dot(q,'#d7e2dd',m+x,y,.24,t);
      }
    }
  }
  // Open steelwork and return duct over the stairs.
  for (const p of [room,left]) for (let i=1;i<=8;i++) {
    const d=Math.min(8.13,5.84+i);
    box(p,'metal:#25282a',8.23-d/2,4.66,i-.18,d,.18,.116);
  }
  box(room,'metal:#38383a',4.21,4.27,5.91,8.01,.405,.57);
  for (const v of [3.12,3.24,3.36]) rod(iron,room(.32,4.52,v),room(8.2,4.52,v),.025);
  box(room,'metal:#bab9b4',7.94,4.12,5.91,.54,.27,1.17);
  for (let i=0;i<5;i++) rect(left,'#595957',5.91,4.14+.025*i,7.664,1.04,.014);
  for (const u of [3.43,6.33]) {
    const wheel=(t,d,y) => room(u+d*cos(t),y,2.28+d*sin(t));
    const [x,,z]=wheel(0,0,0);
    rod(iron,[x,3.16,z],[x,4.84,z],.014);
    b.disc(iron,x,z,3.265,.08,.08,.06,10);
    b.ball('glow:#ffdfaa',x,3.135,z,.038,.047,.038,6);
    for (let i=0;i<12;i++) {
      const t=i*PI/6, end=wheel(t,.643,3.59);
      chain('metal:#434041',[wheel(t,0,3.3),wheel(t,.19,3.319),wheel(t,.48,3.474),wheel(t,.613,3.494),end],.009);
      b.rod(iron,end,wheel(t,.643,3.63),.028,.051,7);
      for (let j=0;j<2;j++) {
        const a=t+j*PI/12, c=a+PI/12;
        b.quad(iron,wheel(a,.507,3.45),wheel(c,.507,3.45),wheel(c,.507,3.486),wheel(a,.507,3.486));
      }
    }
  }
  // The square coffee-machine print: twin demitasses and the same 11:11 as the hours outside.
  const print=(x,y,z) => room(8.211-z,y,2.53-x);
  box(print,iron,0,2.04,0,1.92,1.94,.035);
  rect(print,'#eee8d8',0,2.065,.019,1.86,1.885);
  rect(print,'#9b9386',0,2.138,.022,1.72,1.74);
  rect(print,'#282425',.204,2.16,.024,1.29,1.17);
  rect(print,iron,-.601,2.226,.025,.338,1.398);
  for (let i=0;i<7;i++) rect(print,'#d7cdb7',-.19+.108*i,3.3,.025,.031,.51-.036*(i%3));
  dot(print,'#282425',-.527,3.529,.027,.225);
  dot(print,'#4e473f',-.527,3.529,.029,.141);
  rect(print,iron,-.527,3.498,.031,.423,.059);
  dot(print,'#b3a995',-.527,3.529,.033,.039);
  dot(print,'#453c32',.636,3.431,.031,.099);
  dot(print,'#15141c',.636,3.431,.034,.077);
  rect(print,'#bcb29d',.636,3.422,.038,.074,.018);
  for (let i=0;i<8;i++) {
    rect(print,'#716454',-.222+i*.092,3.621,.033,.057,.046);
    for (let j=0;j<4;j++) dot(print,'#b9af9f',-.263+i*.143,2.261+j*.097,.034,.011);
  }
  for (const s of both) chain('#ded2ba',[print(.06+s*.27,3.526,.031),print(.06+s*.285,3.736,.031),print(.06+s*.39,3.819,.031)],.012);
  for (let i=0;i<3;i++) dot(print,'#b3a995',-.61,2.857+.127*i,.029,.054);
  for (const x of [.03,.48]) {
    rect(print,'#161417',x,2.764,.027,.345,.404);
    rect(print,'#a29686',x,3.012,.03,.146,.048);
    rect(print,'#b9b1a3',x,2.929,.03,.03,.056);
    for (let j=-2;j<3;j++) dot(print,'#a29786',x+j*.046,3.102,.031,.012);
    b.quad('#e2daca',print(x-.069,2.73,.032),print(x+.069,2.73,.032),print(x+.093,2.842,.032),print(x-.093,2.842,.032));
    for (let i=0;i<4;i++) rect(print,'#665c52',x,2.272+i*.1,.031,.253,.039);
  }
  sign(...print(.134,3.356,.038),.512,.166,'','11:11','#242122','#f3eee1',-PI/4);
  box(print,iron,-.68,1.18,0,.68,.77,.033);
  // Open risers wind one and a half turns to a railed quarter landing.
  const stair=(i,d,h) => room(6.97+d*sin(i*PI/6),h,5.75-d*cos(i*PI/6));
  rod(iron,stair(0,0,.01),stair(0,0,3.86),.074,12);
  const arch=(p,y) => {
    for (const j of [.12,.88]) rod(iron,p(j,y),p(j,y+.81),.009,4);
    chain(iron,[p(.12,y+.81),p(.21,y+.88),p(.5,y+.911),p(.79,y+.88),p(.88,y+.81)],.0125);
  };
  for (let i=0;i<18;i++) {
    const y=.16*i;
    prism(iron,[stair(i,.036,y+.1),stair(i,1.075,y+.1),stair(i+1,1.075,y+.1),stair(i+1,.036,y+.1)],.06);
    for (let j=0;j<2;j++) {
      const p=(t,h) => stair(i+(t+j)*.5,1.045,h+(t+j)*.08);
      arch(p,y+.112);
      rod(iron,p(0,y+1.03),p(1,y+1.03),.019);
    }
  }
  box(room,ivory,6.31,2.71,7.515,3.84,.17,1.41);
  box(room,iron,6.446,2.8,6.281,1.048,.08,1.062);
  for (const [u,v,w,d] of [[4.39,6.81,1.532,0],[5.922,6.81,0,-1.06],[5.922,5.75,1.048,0],[6.97,6.81,1.25,0],[4.39,6.81,0,1.38]]) {
    const p=(i,h)=>room(u+w*i,h,v+d*i);
    rod(iron,p(0,3.804),p(1,3.804),.02);
    for (let i=0;i<5;i++) arch((j,h)=>p((i+j)/5,h),2.88);
  }
  // Oak dining chairs: splayed stiles continue through the seat to the curved back.
  function chair(u,v,a,lounge=false) {
    const p=(x,y,z)=>room(u+x*cos(a)-z*sin(a),y,v+x*sin(a)+z*cos(a));
    const k=lounge?iron:oak;
    box(p,lounge?'fabric:#54555a':grey,0,.402,0,.41,.068,.393);
    for (const s of both) {
      rod(k,p(.214*s,.012,.208),p(.168*s,.413,.141),.022,5);
      rod(k,p(.184*s,.012,-.151),p(.164*s,.81,-.219),.021,5);
      rod(k,p(.196*s,.221,.173),p(.178*s,.221,-.166),.012,4);
      rod(k,p(.177*s,.383,.166),p(.172*s,.383,-.166),.027,4);
    }
    const back=(i,h,z) => p(.233*sin(i*.55),h,-.248+z+.019*i*i);
    for (let i=-2;i<2;i++) {
      const lo=j=>(lounge?.456:.708)+.012*j*j, hi=j=>.848-.006*j*j;
      const mat=lounge?'fabric:#54555a':oak;
      for (const d of [0,.028]) b.quad(mat,back(i,lo(i),d),back(i+1,lo(i+1),d),back(i+1,hi(i+1),d),back(i,hi(i),d));
      b.quad(mat,back(i,hi(i),0),back(i+1,hi(i+1),0),back(i+1,hi(i+1),.028),back(i,hi(i),.028));
    }
  }
  function base(u,v) {
    const [x,,z]=room(u,0,v);
    b.lathe(iron,x,z,.005,[[.19,0],[.191,.035],[.103,.61],[.143,.717]],12);
  }
  function napkins(u,v) {
    box(room,trim,u,.753,v,.135,.117,.045);
    for (const s of both) for (let i=0;i<4;i++) {
      const p=(x,h) => room(u+x,.753+h,v+s*.029);
      const a=i*.02;
      b.quad(iron,p(-.079+a,0),p(-.072+a,0),p(.005,.108-1.42*a),p(-.003,.108-1.42*a));
      b.quad(iron,p(.079-a,0),p(.072-a,0),p(-.005,.108-1.42*a),p(.003,.108-1.42*a));
    }
  }
  function table(u,v,window) {
    const [x,,z]=room(u,0,v);
    base(u,v);
    b.disc(chalk,x,z,.717,.422,.422,.036,20);
    if (window) b.disc('stone:#b0d1c9',x,z,.754,.392,.392,.005,20);
    napkins(u,v);
    for (const a of (window?[0,PI/2,PI,-PI/2]:[-PI/2])) chair(u+.572*sin(a),v-.572*cos(a),a);
  }
  function booth(p,x,z,w) {
    box(p,oak,x,.086,z,w,.294,.609);
    box(p,grey,x,.38,z,w,.106,.603);
    box(p,oak,x,.216,z+.262,w,.634,.093);
    box(p,grey,x,.472,z+.159,w,.367,.141);
    if (p===room) for (let i=-1;i<2;i++) {
      bevel(p,'wood:#996138',x+i*.68,.304,z+.311,.643,.45,.041,.018);
      bevel(p,oak,x+i*.68,.345,z+.329,.561,.368,.021,-.017);
    }
    for (const s of both) {
      const a=x+s*(w/2-.253);
      box(p,'fabric:#ede8df',a,.479,z-.033,.412,.322,.16);
      dot(p,'#393739',a,.652,z-.116,.133,true);
    }
  }
  booth(left,2.51,7.903,4.159);
  for (const v of [1.178,2.51,3.842]) table(7.138,v,false);
  for (const u of windowSeats) table(u,1.321,true);
  booth(room,5.086,4.349,2.12);
  box(room,chalk,5.086,.706,3.605,2.084,.047,.812);
  for (const u of [4.57,5.6]) { base(u,3.605); napkins(u,3.605); chair(u,2.989,0); }
  base(1.358,3.549); box(room,oak,1.358,.706,3.549,.824,.047,.791); napkins(1.358,3.549);
  for (const s of both) chair(1.358+s*.618,3.549,s*PI/2,true);
  // Arched, black-barred pier mirror and the narrow planter immediately beside it.
  for (const [u,v,h] of [[2.679,.599,1.32],[.56,2.29,1.69],[7.944,4.826,1.742]]) {
    const [x,,z]=room(u,0,v);
    b.lathe(u===2.679?'wood:#795034':iron,x,z,.004,[[.091,0],[.143,.399],[.119,.41]],10);
    b.disc('#45362f',x,z,.372,.128,.128,.02,10);
    for (let i=0;i<11;i++) {
      const a=i*2.4, l=.052+.018*(i%4);
      const tip=h+.212*sin(i*13.9);
      if (u===2.679) {
        const p=(d,y) => [x+d*cos(a),y,z+d*sin(a)];
        b.quad(i%2?'#435827':'#1f3a24',p(l,.39),p(2*l,tip-.18),p(4*l,tip),p(2*l+.045,tip-.135));
      } else b.rod(i%3?'#2a402f':'#3c5134',[x+l*cos(a),.38,z+l*sin(a)],[x+1.2*l*cos(a),tip,z+1.2*l*sin(a)],.038,.017,5);
    }
  }
  const mirror=(x,y,z=0)=>[1.288+x,y,-.511-z];
  rect(mirror,'metal:#786e59',0,.058,0,.564,1.493);
  for (let i=0;i<12;i++) {
    const p=j=>mirror(.282*cos(PI*j/12),1.551+.282*sin(PI*j/12));
    if (i%2===0) b.quad('metal:#645f54',mirror(0,1.551),p(i),p(i+1),p(i+2));
    rod(iron,p(i),p(i+1),.014);
  }
  for (const x of [-.282,-.177,.177,.282]) rod(iron,mirror(x,.041,.013),mirror(x,Math.abs(x)<.2?1.771:1.55,.013),.013);
  for (let i=0;i<=4;i++) rod(iron,mirror(-.283,.048+i*.376,.013),mirror(.283,.048+i*.376,.013),.012);
}
