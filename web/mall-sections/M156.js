// Rosha, Dezashib · Balad review_photo-42945, 25 February 2022
export const section = {
  title: 'Body Spinner · sweatshirt rails',
  fa: 'رگال‌های سویشرت بادی اسپینر',
  photos: ['https://cdn.balad.ir/crowd-images/review-photo/4NZQofVBasFNNw.jpg'],
  observed: 'At Rosha’s Body Spinner display, a navy graphic hoodie hangs ahead of checks and sage green outerwear on a narrow H-foot stand. The mustard crewneck has a two-colour ticket and a separate plate-foot rail. Dark hangers, stepped tables, red offer cards and vertical wood battens frame the display.',
  estimated: 'A close view of the February 2022 display. Hanger spacing, stand dimensions and the depth to the wall are scaled by clothing and shoppers. The print, folds, shoe shapes and partly hidden stock are simplified.',
  camera: [1.55, 1.61, 3.1], target: [.20, 1.34, 0]
};

export function draw(b, sign) {
  const frame = 'metal:#49352f', steel = 'metal:#c7c7bf', black = '#201e23', chalk = '#f6eee1';
  const navy = '#18223c', check = '#383352', sage = '#80a58c', ochre = '#efb428', pink = '#efc3c6';
  const cloth = c => 'fabric:' + c, sides = [-1, 1];
  const box = (...args) => b.box(...args);
  const rod = (k,a,d,r,n=5) => b.rod(k,a,d,r,r,n);
  const strip = (k,a,d) => { for (let i=1;i<a.length;i++) b.quad(k,a[i-1],a[i],d[i],d[i-1]); };

  // The change from staggered oak boards to the tiled department-store aisle.
  box('wood:#856858',0,-.076,-1.2,9.6,.072,4.8);
  for(let j=0;j<24;j++) for(let i=-1;i<6;i++) {
    const x=-4.8+i*1.6+(j%3)*.52, u=Math.max(x,-4.8), v=Math.min(4.8,x+1.6);
    if(v>u) b.floor(['wood:#b09480','wood:#b99e8c','wood:#b69882'][(i+j*2+3)%3],(u+v)/2,1.1-.2*j,v-u-.003,.198,0);
  }
  box('tile:#e3ddcf',0,-.08,2.7,9.6,.08,3);
  box('metal:#c09a6c',0,0,1.2,9.6,.002,.025);
  box('plaster:#ece8dd',0,0,-3.64,9.6,3.34,.1);
  box('plaster:#ebe6db',-4.8,0,-1.2,.1,3.34,4.8);
  box(black,0,3.04,-3.55,9.6,.3,.1);
  for(let i=0;i<18;i++) box('wood:#af6533',.51+i*.183,0,-3.52,.055,2.79,.115);
  box('wood:#9d5a31',2.06,2.78,-3.52,3.18,.065,.115);
  box('#201c20',0,3.34,-1.2,9.6,.15,4.8);
  for(let i=0;i<48;i++) box('wood:#634b40',i*.2-4.7,3.17,-1.2,.035,.18,4.8);
  for(let x=-4;x<4.2;x+=1.2) for(const z of [-2.9,-1.4,.1]) {
    b.disc(black,x,z,3.169,.078,.078,.17,8);
    b.disc('glow:#fff6e8',x,z,3.165,.056,.056,.005,10);
  }

  // Suspended light-box with the double arc, centre dot and pointed tail.
  for(const x of [-2.43,-1.23]) box(frame,x,3.04,.08,.013,.3,.013);
  box(black,-1.83,2.56,.08,1.58,.5,.08);
  sign(-1.85,2.921,.124,.72,.215,'','BODY','transparent','#fff1cb');
  sign(-1.6,2.693,.124,1.14,.245,'','SPINNER','transparent','#fff1cb');
  const arc = (r,a) => [-2.36+r*Math.cos(a),2.85+r*Math.sin(a),.126];
  for(const [r,w] of [[.171,.028],[.127,.011]]) for(let i=0;i<22;i++) {
    const a=4.25-i*.235, t=a-.235;
    b.quad('#fff2c3',arc(r,a),arc(r,t),arc(r-w,t),arc(r-w,a));
  }
  rod('glow:#ffdf92',[-2.385,2.8,.12],[-2.385,2.8,.127],.036,12);
  for(const s of sides) b.quad('#ffedbd',[-2.36+s*.14,2.71,.126],[-2.36+s*.068,2.589,.126],[-2.36,2.682,.126],[-2.36,2.746,.126]);
  rod('#ce2442',[-2.73,2.58,-3.59],[-2.73,2.58,-3.565],.22,28);
  sign(-2.73,2.58,-3.56,.36,.16,'','SALE','transparent',chalk);
  for(const x of [-.36,.06]) box(steel,x,2.81,-1.57,.004,.52,.004);
  box(chalk,-.15,2,-1.57,.61,.86,.01);
  box('#98233b',-.15,2.075,-1.561,.53,.74,.01);
  sign(-.15,2.445,-1.55,.53,.11,'حراج پایان فصل','','#31222a',chalk);
  sign(-.15,2.246,-1.55,.45,.32,'حراج','UP TO 60%','transparent',chalk);

  // The origin of each garment is its hook on the rail. u runs along the
  // shoulders, v down, d out from the cloth. Rotate this frame for side stock.
  function top(x,y,z,c,i,side=false,feature=false) {
    const p=(u,v,d=0)=>side?[x+d,y-v,z-u]:[x+u,y-v,z+d];
    const k=cloth(c), hem=.835+.017*Math.sin(i*2), fine=!side;
    const hook=fine?[[0,.07],[0,.045],[.021,.02],[.021,-.007],[.01,-.02],[-.012,-.02],[-.022,0]]:[[0,.077],[.018,-.015],[-.018,-.015],[-.018,.006]];
    for(let j=1;j<hook.length;j++) {
      const a=hook[j-1], d=hook[j];
      if(fine) rod(steel,p(...a),p(...d),.003,4);
      else b.quad(steel,p(...a,-.004),p(...a,.004),p(...d,.004),p(...d,-.004));
    }
    for(const s of sides) {
      if(fine) b.rod(black,p(0,.071),p(s*.218,.16),.019,.011,5);
      else b.quad(black,p(0,.058),p(s*.218,.15),p(s*.218,.18),p(0,.09));
    }
    const widths=fine?[-1,-.82,-.71,-.54,-.38,0,.38,.54,.71,.82,1]:[-1,-.44,0,.44,1];
    const rows=[0,.385,hem-.056,hem].map((v,j)=>widths.map((t,l)=>{
      const drop=.105+Math.abs(Math.abs(t)-.38)*.118, fold=l%2?.013:-.009;
      const depth=Math.abs(t)<=.38?.034:.024+fold*(j===0?.32:1);
      return p(t*[.211,.191,.202,.191][j],v||drop,depth-(j===3?.008:0));
    }));
    for(let j=1;j<4;j++) strip(k,rows[j-1],rows[j]);
    const back=widths.map(t=>p(t*.211,.102+Math.max(0,Math.abs(t)-.38)*.118,-.023));
    strip(k,back,widths.map(t=>p(t*.19,hem,-.021)));
    strip(k,back,rows[0]);
    for(const s of sides) {
      // Sagging sleeve, pulled in at the rib cuff. Alternating check bands
      // follow the sleeve itself, so the pattern wraps the exposed edge.
      const sleeve=(v,u,r)=>[[-1,0],[-.55,.91],[.54,1],[1,.1],[.54,-.88],[-.62,-.82],[-1,0]].map(([a,d])=>p(s*(u+a*r),v,d*r*.68));
      const a=sleeve(.148,.193,.018), m=sleeve(.209,.208,.072), d=sleeve(hem-.076,.248,.055), e=sleeve(hem-.018,.244,.041);
      if(fine) { strip(k,a,m); strip(k,m,d); strip(k,d,e); }
      else { strip(k,m,e); strip(k,a,m); }
      if(c===check) {
        const band=t=>sleeve(.209+t*(hem-.285),.208+t*.04,.0735-t*.017);
        for(let l=0;l<9;l++) strip(cloth(l%2?'#b9a2a3':'#862f4b'),band(l/9),band(l/9+(l%2?.009:.04)));
        for(const t of [.34,.65]) b.quad('#933751',p(s*.221,.19,t*.058),p(s*.234,.2,t*.058),p(s*.271,hem-.066,t*.046),p(s*.259,hem-.066,t*.046));
      }
    }
    if(!feature) return;
    box(black,x,y-.131,z+.014,.067,.024,.004);
    if(c===navy) {
      for(const s of sides) {
        b.rod(k,p(s*.108,.07),p(s*.007,.164,.044),.048,.024,8);
        rod(black,p(s*.032,.15,.062),p(s*.026,.343,.049),.004);
        rod('metal:#d3ac74',p(s*.026,.343,.049),p(s*.026,.362,.048),.004);
      }
      for(let j=0;j<13;j++) {
        const w=.193*Math.sqrt(1-(j/13)**2);
        box(j<2?'#db9952':'#ede7d7',x,y-.45+j*.012,z+.037,w,.007,.002);
      }
      for(const s of sides) b.quad(cloth('#202b45'),p(0,.738,.037),p(s*.14,.738,.04),p(s*.087,.584,.038),p(0,.584,.037));
    } else {
      for(const s of sides) rod(k,p(0,.151,.034),p(.082*s,.105,.034),.008);
      rod('#785635',p(.065,.115,.038),p(.066,.204,.052),.0014);
      box(chalk,x+.066,y-.277,z+.052,.066,.094,.003);
      box('#d7283d',x+.066,y-.277,z+.054,.066,.031,.003);
      for(let j=0;j<4;j++) box('#514541',x+.066,y-.21-j*.008,z+.054,.03-j*.003,.002,.002);
    }
  }

  // Two back-to-back arms share a mast; only the hoodie rack has runners.
  function stand(x,z,h,front,rear,feet) {
    if(feet) {
      for(const s of sides) box(frame,x,.005,z+s*.47,.52,.029,.031);
      box(frame,x,.006,z,.031,.028,.94);
    } else box(frame,x,.003,z,.58,.025,.66);
    box(frame,x,.022,z,.034,h+.045,.034);
    rod(frame,[x,h,z-.56],[x,h,z+.56],.015,8);
    for(const s of sides) {
      rod(steel,[x,h,z+s*.525],[x,h,z+s*.57],.018,8);
      const colors=s===1?front:rear;
      colors.forEach((c,i)=>top(x,h,z+s*(.505-.077*i),c,i,false,s===1&&!i));
    }
  }
  stand(-.23,-.04,1.43,[navy,navy,check,check,'#322b40'],[navy,sage,sage,'#648270',sage],true);
  stand(1.13,.14,1.32,[ochre,'#ecad76','#ffce94','#732f27',pink],[navy,black,'#38543e',navy,black],false);
  box(frame,1.13,1.36,.14,.016,.32,.016);
  box('#762821',1.13,1.615,.14,.275,.173,.013);
  sign(1.13,1.704,.149,.257,.142,'','UP TO 10%','transparent',chalk);

  // Parallel sale rails beyond the centre aisle.
  const stock=['#525744',black,navy,'#ede1cf',chalk,'#264e82','#993e34','#bc9068'];
  for(const [x,z,h] of [[-2.28,-1.04,1.52],[.96,-1.59,1.48],[2.98,-1.42,1.55],[-3.53,-3.14,1.94],[1.84,-3.08,1.93]]) {
    for(const s of sides) {
      box(frame,x+s*.8,0,z,.037,.036,.6);
      box(frame,x+s*.8,.02,z,.027,h-.02,.027);
    }
    box(frame,x,h-.014,z,1.7,.028,.028);
    for(let i=0;i<18;i++) top(x-.73+i*.086,h,z,stock[(Math.floor(i/3)+Math.floor(Math.abs(x)*4))%8],i,true);
  }

  // Open steel tables and decks; offset the folds and reveal the dark seams.
  function table(x,z,w,h,levels,colors) {
    for(const s of sides) for(const t of sides) box(frame,x+s*(w/2-.014),0,z+t*.245,.028,h,.028);
    for(const [i,y] of levels.entries()) {
      box(frame,x,y-.04,z,w,.027,.515);
      box(x>0?chalk:'wood:#705546',x,y-.013,z,w,.013,.52);
      if(!y||y<.1) continue;
      const n=Math.floor(w/.32);
      for(let j=0;j<n;j++) for(let l=0;l<3+(j%2);l++) {
        const u=x+(j-(n-1)/2)*w/n+.009*Math.sin(j+l), v=z+.011*Math.cos(l*3+j);
        box(cloth(colors[(i+j)%colors.length]),u,y+.04*l,v,.293,.038,.373);
      }
    }
  }
  table(-1.56,-.1,1.83,.86,[.86],[navy,'#b3a38b',black,'#4e5056','#e4d7bf']);
  table(-1.6,.579,1.57,.53,[.055,.53],[black,'#656c56','#737277',chalk,'#505557']);
  for(let i=0;i<6;i++) {
    const x=-2.21+i*.219;
    b.disc(black,x,.6,.055,.086,.159,.024,8);
    b.ball(cloth('#392d29'),x,.119,.62,.082,.062,.141,7);
    b.lathe(black,x,.534,.112,[[.076,0],[.067,.124],[.048,.124],[.048,.077]],8,1.16);
  }
  table(2.29,.18,1.14,1.26,[.21,.56,.91,1.26],[sage,pink,ochre,chalk]);
  table(-1.36,-3.28,1.95,2.05,[.41,.84,1.24,1.66,2.05],[navy,black,chalk,'#b19272']);
}
