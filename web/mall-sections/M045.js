// Balad gallery 4jal8f9Efk1DFS, poi_photo-351812 (@marco_polo.ir, 2021-06-11).
// Arg Center, ال سی وایکیکی, views lc-3, lc-4 and detail lc-1.
export const section = {
  title: 'The two curved balcony fronts at LC Waikiki',
  fa: 'لبهٔ دو بالکن قوسی مقابل ال سی وایکیکی',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/ei_1624783630972.jpg',
    'https://argcenter.com/img/lc-3.jpg',
    'https://argcenter.com/img/lc-4.jpg',
    'https://argcenter.com/img/lc-1.jpg'
  ],
  observed: 'Deep white fascia bands turn past round columns. Clear panes sit in dark shoes beneath a bright continuous handrail. The soffits have square grilles, downlights and a slatted band with transverse lights. The Persian lettering is above the English one in the atrium photo.',
  estimated: 'A sector beside the lifts only. Radius, floor heights, glazing joints, metal profiles and ceiling spacing are estimated. The shop depth is compressed; fittings from the official views stand in for the stock in the 2021 photo. The upper seating is schematic.',
  camera: [2.33, 1.65, 10.03], target: [0, 5.22, 0]
};

export function draw(b, sign) {
  const R = 9.6, rise = 4.95, clear = 3.57;
  const white = 'plaster:#f5f2eb', reveal = 'plaster:#d1c9bc', dark = 'metal:#282629';
  const silver = 'metal:#b9c3c6', edge = 'metal:#67727a', light = 'glow:#fff1cc';
  // One angular unit per pane. The origin is at the nose of the middle bay.
  const p = (t,d,y) => [(R+d)*Math.sin(.12*t), y, R-(R+d)*Math.cos(.12*t)];
  const strip = (k,a,c,d,y,e,h) => b.quad(k,p(a,d,y),p(c,d,y),p(c,e,h),p(a,e,h));
  const flat = (k,a,c,d,e,y) => strip(k,a,c,d,y,e,y);
  const ring = (k,d,y,e,h) => {
    for (let i=-9;i<9;i+=.5) strip(k,i,i+.5,d,y,e,h);
  };
  function balcony(y) {
    const f = y - (rise-clear);
    ring(reveal, .09,f, 0,f+.055);
    ring('plaster:#eff2f1', 0,f+.055, 0,y-.06);
    ring('stone:#d5dde0', 0,y-.06, -.012,y-.015);
    ring('stone:#f5f6f1', -.012,y-.015, .062,y+.01);
    ring(dark, .062,y+.01, .062,y+.096);
    ring(silver, .062,y+.096, .182,y+.096);
    ring(edge, .182,y+.096, .182,y);
    ring('stone:#aba69e', .182,y, .28,y);
    ring('stone:#e5e3db', .28,y, 2.28,y);
    ring('stone:#41393a', 2.28,y, 4.8,y);
    for (const t of [-9,9]) b.quad(reveal,p(t,0,f),p(t,4.8,f),p(t,4.8,y),p(t,0,y));
    for (let i=-9;i<9;i++) {
      // Flat panes in a curved channel, with exposed green-grey cut edges.
      strip('glass:#a5cedb',i+.004,i+.996,.12,y+.096,.12,y+1.06);
      strip('#64818a',i+.004,i+.011,.118,y+.096,.118,y+1.06);
      strip('metal:#485461',i,i+1,.081,y+1.046,.081,y+1.09);
      strip(silver,i,i+1,.081,y+1.09,.096,y+1.112);
      flat('metal:#f1f3eb',i,i+1,.096,.15,y+1.112);
      strip(edge,i,i+1,.15,y+1.112,.16,y+1.046);
      flat(dark,i,i+1,.081,.16,y+1.046);
    }
  }
  function lamp(x,z,y) {
    b.disc('metal:#8d806e',x,z,y-.028,.112,.112,.027,10);
    b.disc(light,x,z,y-.034,.081,.081,.008,10);
  }
  function soffit(y,level) {
    ring('plaster:#e7dfd2',.09,y,2.24,y);
    ring(reveal,2.24,y,2.24,y+.095);
    ring('#251e1a',2.24,y+.095,3.37,y+.095);
    ring(reveal,3.37,y+.095,3.37,y);
    ring(white,3.37,y,4.8,y);
    for (let i=-9;i<9;i++) {
      const [x,,z] = p(i+.5,1.88,y);
      lamp(x,z,y);
      if (i%4===0 && Math.abs(i)<8) {
        flat('metal:#9d9486',i-.19,i+.19,.74,1.22,y-.008);
        flat(dark,i-.15,i+.15,.78,1.18,y-.013);
        for (let j=-2;j<=2;j++) flat(silver,i-.15,i+.15,.968+j*.068,.99+j*.068,y-.018);
      }
      if (i%2) {
        const [u,,v] = p(i+.34,.88,y);
        b.disc('#363031',u,v,y-.026,.043,.043,.021,8);
      }
      // Linear lights occupy individual slots in the fan of timber blades.
      for (let j=0;j<9;j++) {
        const t = i+(j+.5)/9, lit = j===4 && level!==0, w = lit ? .032 : .013;
        flat(lit?'glow:#fffaf0':'wood:#78513b',t-w,t+w,2.24,3.37,y+.006);
        for (const u of [t-w,t+w]) b.quad('wood:#462f22',p(u,2.24,y+.006),p(u,3.37,y+.006),
          p(u,3.37,y+.095),p(u,2.24,y+.095));
      }
    }
  }
  function column(t,y) {
    const [x,,z] = p(t,1.26,y), c = y+clear;
    b.disc('stone:#8b8076',x,z,y+.001,.492,.492,.008,20);
    b.disc(edge,x,z,y+.009,.422,.422,.078,24);
    b.lathe('stone:#f6f1e7',x,z,y,[[.414,.087],[.414,clear-.025]],28);
    if (y>rise && t>0) b.lathe('metal:#302d35',x,z,y,[[.418,1.22],[.418,clear-.024]],28);
    b.disc(dark,x,z,c-.03,.497,.497,.029,24);
    b.disc('glow:#ffc477',x,z,c-.025,.519,.519,.013,24);
  }
  // The straight shop lintel is the chord between the curved gallery returns.
  const [end,,back] = p(3,4.8,0);
  function threshold(y) {
    const x = y ? -.82 : 1.38, header = y+clear-.8;
    b.box('stone:#d6b895',0,y-.14,back-1.55,2*end,.15,3.1);
    b.box(white,0,y+clear-.02,back-1.55,2*end,.15,3.1);
    b.box('plaster:#edc598',0,y,back-3.07,2*end,clear,.08);
    b.box('plaster:#f8e9d7',x,header,back-.32,6.35,.8,.58);
    b.box('glow:#ffe5ba',x,header-.02,back-.53,6.29,.019,.045);
    b.box(edge,x,y+.01,back-1.86,1.96,.085,.65);
    for (const s of [-1,1]) {
      const w = end-3.16-s*x;
      b.box('stone:#29232a',s*(end-w/2),y,back-.24,w,clear,.48);
      b.box(white,x+s*3.18,y,back-1.64,.09,clear,2.92);
      b.box(silver,x+s*3.16,y,back+.006,.032,clear,.015);
      b.box('glow:#ffe6c0',x+s*2.02,y+.27,back-3.01,2.02,2.23,.035);
      b.box(silver,x+s*.949,y+.05,back-2.125,.032,1.08,.031);
      for (const d of [1.18,2.86]) {
        b.box(edge,x+s*d,y+.01,back-2.37,.05,.043,.6);
        b.box(silver,x+s*d,y+.053,back-2.37,.03,1.57,.03);
      }
      for (let j=0;j<7;j++) {
        const u=x+s*(1.34+.227*j);
        b.box('fabric:'+['#243547','#8e4046','#f5e1c4','#454444'][j%4],u,y+.43,back-2.37,.218,1.1,.46);
        b.box(silver,u,y+1.53,back-2.37,.018,.1,.02);
      }
      b.box(silver,x+s*2.02,y+1.62,back-2.37,1.75,.033,.036);
    }
    for (const u of [-2.82,-.94,.94,2.82]) {
      b.box(silver,x+u,y+.01,back+.08,.087,.17,.23);
      b.box('glass:#d2e0dc',x+u,y+.18,back+.08,.035,1.22,.29);
      b.box(silver,x+u,y+.17,back+.226,.032,1.25,.023);
    }
    for (let i=0;i<5;i++) {
      b.box(white,x,y+.095+i*.247,back-1.86,1.94,.027,.69);
      for (let j=0;j<7;j++) {
        const k=['#efe4d9','#988639','#db7939','#c9433d','#912430','#56244f','#325778'][j];
        b.box('fabric:'+k,x+(j-3)*.264,y+.122+i*.247,back-1.86,.251,.2,.54);
      }
      lamp(x+(i-2)*1.25,back-.88,y+clear-.02);
    }
    sign(x,header+.39,back+.03,4.5,.75,y?'ال سی وایکیکی':'',y?'':'LC WAIKIKI','transparent','#5433ff');
    b.box('metal:#aa1628',x+.5,y+1.86,back-.98,.53,.74,.03);
    for (const s of [-1,1]) b.box(edge,x+.5+s*.2,y+2.6,back-.98,.009,.95,.009);
    sign(x+.5,y+2.2,back-.958,.47,.42,'','50','transparent','#fffaf2');
  }
  for (let t=-9;t<9;t+=.5) {
    const a=p(t,2.28,0), c=p(t+.5,2.28,0);
    b.quad('stone:#dedbd2',a,c,[c[0],0,12],[a[0],0,12]);
  }
  ring('stone:#443a38',2.28,0,4.8,0);
  for (let level=0;level<3;level++) {
    const y = level*rise;
    if (level) balcony(y);
    soffit(y+clear,level);
    for (const t of [-8,-3.3,3.3,8]) column(t,y);
    for (let i=-9;i<9;i++) {
      if (Math.abs(i+.5)<3 && level!==2) continue;
      strip('stone:#302b30',i,i+1,4.8,y,4.8,y+clear);
      strip(edge,i,i+.02,4.79,y,4.79,y+clear);
      strip(dark,i,i+1,4.73,y,4.73,y+.115);
      strip('metal:#57494a',i,i+1,4.73,y+.115,4.73,y+.135);
      strip(dark,i,i+1,4.74,y+clear-.095,4.74,y+clear);
      if (level===1 && i>=3 && i<=5) {
        strip('glow:#ef995d',i+.03,i+.97,4.76,y+.22,4.76,y+3.32);
        strip('glass:#afbec9',i,i+1,4.69,y+.13,4.69,y+3.43);
      }
    }
    if (level<2) threshold(y);
    else for (let i=-3;i<=3;i++) {
      const [x,,z] = p(i*.71,.74,y);
      b.box('metal:#302728',x,y,z,.35,.4,.35);
      b.box('fabric:#383039',x,y+.4,z,.59,.12,.58);
      b.box('fabric:#413342',x,y+.49,z+.24,.59,.4,.1);
    }
  }
}
