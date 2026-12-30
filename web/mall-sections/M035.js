export const section = {
  title: 'Blue-lit escalator landing by the OPAL letters',
  fa: 'پاگرد پله‌برقی با نور آبی کنار حروف اُپال',
  photos: [
    'https://snapppay.ir/wp-content/uploads/2025/04/opal-2.jpeg',
    'https://www.flytoday.ir/blog/wp-content/uploads/2023/07/opal4.jpg',
    'https://upload.wikimedia.org/wikipedia/commons/d/dc/View_Of_Opal_Mall_From_The_3rd_Floor.jpg'
  ],
  observed: 'White relief letters on a green turf block beside the lower bend. Checked bands on the glass, black returning belts, blue skirt lights, mirror cladding, radial joints in dark stone, ringed columns and a web of light over the outer aisle.',
  estimated: 'Paired runs based on the wider atrium view. Rise, comb details, upper cutout, aisle spacing and display depths are estimates. Floor reflections and the curving inlay are simplified.',
  camera: [3.64, 1.61, 4.28], target: [0.16, 1.18, -0.15]
};

const steel = 'metal:#b9c3cf', rim = 'metal:#e4e6df', black = '#15151e', blue = 'glow:#597fff';
const white = 'plaster:#f3eee6', warm = 'glow:#fff3dc', glass = 'glass:#b5d8ed';
const height = i => i <= 0 ? 0 : i === 1 ? .08 : i <= 23 ? .22 + (i-2)*.2 : i === 24 ? 4.56 : 4.64;

function flight(b,z) {
  // The first and last three treads flatten into the combs.
  for (let i=-3; i<=28; i++) {
    const x=-i*.35, y=height(i)+.012;
    b.box('metal:#464956',x,y-.222,z,.349,.222,1);
    b.floor('metal:#686d77',x,z,.335,.995,y+.001);
    b.floor('#cba252',x+.161,z,.014,.99,y+.003);
    for (let j=-10;j<=10;j+=(i>8?2:1)) b.floor('#383b46',x,z+j*.046,.307,.009,y+.002);
  }
  for (const dir of [1,-1]) {
    const x=dir>0?1.225:-9.975, y=dir>0?0:4.64;
    b.box(steel,x+dir*.6,y,z,1.2,.018,1.55);
    b.floor('metal:#787e89',x+dir*.7,z,.009,1.54,y+.02);
    for (let j=-26;j<=26;j++) {
      b.floor('#656c76',x+dir*.61,z+j*.028,1.155,.004,y+.019);
      if (Math.abs(j)<18) b.floor('#e5b857',x+dir*.016,z+j*.028,.07,.022,y+.023);
    }
    for (const s of [-1,1]) {
      const u=z+s*.61;
      if (dir>0) b.box('#353b47',x+.099,-.22,u,.21,.205,.195);
      b.box('metal:#666e7b',x+dir*.099,y+.018,u,.21,.205,.195);
      b.box(black,x+dir*.203,y+.041,u,.015,.165,.141);
      b.box('glow:#f34e32',x+dir*.215,y+.128,u,.015,.043,.05);
      const tip=a=>[x+dir*.37*Math.sin(a),y+.613+.37*Math.cos(a),u];
      for (let i=0;i<16;i++) {
        const a=i*Math.PI/16, c=(i+1)*Math.PI/16;
        b.rod(black,tip(a),tip(c),.04,.04,8);
        if (dir>0 && i%2===0) {
          const mirror=t=>[tip(t)[0],-tip(t)[1],u];
          b.rod('#11151a',mirror(a),mirror(a+Math.PI/8),.04,.04,4);
        }
        if (i<8) b.quad(glass,tip(a),tip(c-.001),tip(Math.PI-c+.001),tip(Math.PI-a));
      }
    }
  }
  const breaks=[-3.5,0,1,2,5,8,11,14,17,20,23,24,25,28.5];
  for (let k=1;k<breaks.length;k++) {
    const a=breaks[k-1], c=breaks[k], x=-a*.35, w=-c*.35, y=height(a), h=height(c);
    const p=(u,v,t)=>[x+(w-x)*t,Math.max(.001,y+(h-y)*t+v),z+u];
    function strip(key,u,v,r,q,start=0,end=1) {
      b.quad(key,p(u,v,start),p(u,v,end),p(r,q,end),p(r,q,start));
    }
    if (h>.92) strip('metal:#736f70',-.77,-.92,.77,-.92);
    for (const s of [-1,1]) {
      const u=s*.61;
      strip(k%2?'metal:#a7a5a1':'metal:#91959b',s*.77,-.92,s*.77,.085);
      strip(rim,s*.77,.085,s*.74,.16);
      strip(steel,s*.74,.16,s*.51,.21);
      strip('metal:#555f76',s*.51,.21,s*.501,-.115);
      strip(blue,s*.505,.132,s*.507,.16);
      strip(blue,s*.73,.166,s*.684,.176);
      if (h<1.6) {
        const reflection=(t,v)=>[x+(w-x)*t,-y-(h-y)*t-v,z+s*.77];
        b.quad('#39434d',reflection(0,.01),reflection(1,.01),reflection(1,.19),reflection(0,.19));
        b.quad('#374989',reflection(0,.19),reflection(1,.19),reflection(1,.215),reflection(0,.215));
      }
      strip(glass,u,.186,u,.97);
      strip('metal:#9baeb9',u,.19,u,.96,0,.006);
      strip(rim,u,.921,u,.952);
      b.rod(black,p(u,.983,0),p(u,.983,1),.04,.04,8);
      const n=2*Math.ceil(Math.hypot(w-x,h-y)/.082);
      for (let j=0;j<n;j++) for(let row=j%2;row<3;row+=2) {
        const v=.802+.039*row;
        strip('#e9f4ff',u+s*.003,v,u+s*.003,v+.039,j/n,(j+1)/n);
      }
    }
  }
}

// Extrude paired contours so the counters of O, P and A are open from either aisle.
function letters(b,flip) {
  const face=flip>0?'glow:#f3f9ff':'#8c99ae', edge=flip>0?'#c2cedb':'#546377';
  const arc=(x,y,r,h,n,start,end)=>Array.from({length:n+1},(_,i)=>{
    const t=start+(end-start)*i/n, c=Math.cos(t), s=Math.sin(t);
    return [x+r*c,y+h*s,x+(r-.179)*c,y+(h-.179)*s];
  });
  function stroke(path,closed=false) {
    const point=(i,j,z)=>[path[i][j],flip*(.93+path[i][j+1]),z];
    for (let i=1;i<path.length;i++) {
      for (const z of [.895,1.205]) b.quad(face,point(i-1,0,z),point(i,0,z),point(i,2,z),point(i-1,2,z));
      for (const j of [0,2]) b.quad(edge,point(i-1,j,.895),point(i,j,.895),point(i,j,1.205),point(i-1,j,1.205));
    }
    if (!closed) for (const i of [0,path.length-1])
      b.quad(edge,point(i,0,.895),point(i,2,.895),point(i,2,1.205),point(i,0,1.205));
  }
  stroke(arc(-1.92,.45,.37,.45,32,0,2*Math.PI),true);
  stroke([[-1.519,0,-1.331,0],[-1.519,.9,-1.331,.9]]);
  stroke([[-1.331,.9,-1.331,.721],...arc(-1.16,.614,.291,.286,16,Math.PI/2,-Math.PI/2),[-1.331,.328,-1.331,.507]]);
  stroke([[-.9,0,-.694,0],[-.59,.9,-.502,.612],[-.391,.9,-.479,.612],[-.081,0,-.287,0]]);
  stroke([[-.638,.18,-.591,.33],[-.343,.18,-.39,.33]]);
  stroke([[-.042,.90,.154,.90],[-.042,0,.154,.182],[.593,0,.593,.182]]);
}

function landing(b,sign) {
  // Tinted stone over a dark reflected silhouette, bounded by the surrounding marble.
  const dark='stone:#1f242b';
  b.box(dark,-.5,-2.16,.75,12,.16,9.5);
  for (const s of [-1,1]) {
    b.box(dark,-.5,-2,.75+s*4.74,12,2,.02);
    b.box(dark,-.5+s*5.99,-2,.75,.02,2,9.5);
  }
  b.floor('glass:#1f2831',-.5,.75,12,9.5,0);
  for (const f of [-1,1]) {
    b.box(f>0?'fabric:#31743b':'#183d32',-.82,f>0?0:-.93,1.05,3.04,.93,.56);
    letters(b,f);
  }
  b.floor('#15211c',-.82,1.05,3.12,.62,.006);
  b.floor('fabric:#50944c',-.82,1.05,3.034,.55,.933);
  sign(-.82,.47,1.338,2.52,.32,'','SHOPPING  CENTER','transparent','#fcfcff');
  for (let i=0;i<80;i++) {
    const p=(j,r)=>[-1.53+r*Math.cos(j*Math.PI/40),.003,1.05+r*Math.sin(j*Math.PI/40)];
    for (const [r,width,key] of [[.7,.054,'stone:#dad7cd'],[3.95,.012,'#65686b']])
      b.quad(key,p(i,r),p(i+1,r),p(i+1,r+width),p(i,r+width));
    b.quad('#585e61',p(i,.752),p(i+.026,.752),p(i+.026,3.95),p(i,3.95));
  }
}

function aisle(b) {
  const marble='stone:#d8c6b1';
  for (const [x,z,w,d] of [[-10.25,.75,7.5,9.5],[6.75,.75,2.5,9.5],[-3,-7,22,6],[-3,6.25,22,1.5]])
    b.box(marble,x,-2.16,z,w,2.16,d);
  for (const [x,z,w,d] of [[-12,-1.5,4,17],[4.35,-1.5,7.3,17],[-4.65,-6.4,10.7,7.2],[-4.65,4,10.7,6]]) {
    b.box(white,x,3.72,z,w,.9,d);
    b.box('stone:#36353a',x,4.62,z,w,.02,d);
  }
  for (const z of [-2.8,1]) {
    b.box(warm,-4.65,3.778,z,10.7,.032,.04);
    b.box('stone:#b0a59e',-4.65,4.248,z,10.7,.017,.03);
    b.box(steel,-4.65,5.63,z,10.7,.05,.058);
    b.quad(glass,[-10,4.64,z],[.7,4.64,z],[.7,5.63,z],[-10,5.63,z]);
    for (let j=0;j<=8;j++) b.box(steel,-10+j*10.7/8,4.64,z,.03,.99,.03);
  }
  b.box(white,-3,8.36,-1.5,22,.25,17);
  b.box('stone:#282433',-3,0,-9.76,22,8.36,.3);
  b.box('stone:#292630',-13.84,0,-1.5,.32,8.36,17);
  for (const z of [-3.6,.6,4.8]) {
    b.box(black,-13.6,0,z,.21,3.54,3.95);
    b.box('metal:#34333b',-13.45,0,z,.1,2.82,2.45);
    b.box(black,-13.387,0,z,.028,2.82,.017);
    b.box(warm,-13.48,.65,z-1.6,.1,1.42,.43);
    for(let i=0;i<8;i++) b.box(black,-13.42,.85+.134*i,z-1.6,.03,.035,.29);
  }
  for (const x of [-10.8,-6.4,-2,2.4,6.8]) {
    b.box('wood:#a97954',x,.04,-9.56,4.04,3.46,.1);
    b.box(x<0?'glow:#ffd398':'wood:#885743',x,.23,-9.45,3.6,3,.11);
    for (let i=-2;i<=2;i++) {
      b.box('metal:#5d4944',x+i*.68,.03,-8.63,.036,3.55,.072);
      b.box(i%2?'wood:#744732':'#483d3b',x+i*.68,.03,-9,.61,.8+i*.084,.45);
      b.box(warm,x+i*.68,.83+i*.084,-9,.62,.037,.46);
    }
    b.box('stone:#222128',x,0,-8.6,4.4,.07,.18);
    b.box('stone:#222128',x+2.01,0,-8.6,.37,3.7,.45);
    b.box('stone:#222128',x,3.39,-8.6,4.4,.33,.31);
    b.box('glass:#f4dfc9',x,.07,-8.63,3.65,3.56,.022);
  }
  b.box(warm,2.4,1.35,-9.27,1.28,1.42,.07);
  b.box('glow:#f3be3f',2.4,1.45,-9.22,1.1,1.22,.04);
  b.box('wood:#778040',2.4,1.49,-9.19,1,.22,.025);
  for (const [x,z] of [[-6,-4.82],[.8,-4.82],[-7.45,2.3]]) {
    b.disc('#84766c',x,z,.001,.63,.63,.005,24);
    b.lathe(black,x,z,0,[[.504,0],[.504,3.72]],24);
    for(let i=0;i<4;i++) b.lathe(white,x,z,.15+i*.89,[[.51,0],[.51,.876]],24);
  }
  // Interlocked pinwheels in the aisle ceiling and dark inlay on the lighter paving.
  for (let i=-11;i<5;i++) for (let j=-7;j<3;j++) if (i<-8 || j<-4) {
    for (const y of [.002,3.715]) for (const along of [0,1]) {
      const p=(t,d)=>{
        const q=.135*Math.sin(t*2*Math.PI)+d;
        return [(i+(along?t:q))*1.13,y,(j+(along?-q:t))*1.13];
      };
      for (let k=0;k<6;k++) b.quad(y<1?'#563d31':warm,p(k/6,-.024),p(k/6,.024),p((k+1)/6,.024),p((k+1)/6,-.024));
    }
  }
  b.box(warm,-3,3.694,-4.11,21,.02,.055);
  for (let x=-12;x<=7;x+=1.75) for (const z of [-3.34,2.12]) {
    b.floor(steel,x,z,.185,.185,3.694);
    b.floor(warm,x,z,.136,.136,3.692);
  }
}

export function draw(b,sign) {
  aisle(b);
  landing(b,sign);
  flight(b,-.12);
  flight(b,-1.68);
}
