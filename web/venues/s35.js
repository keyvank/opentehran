export const venue = {
  name: 'Cafe Geek', fa: 'کافه گیک',
  // CafeYab originals -254 (library), img-20180303-212521-135 (table room), cafegeek-4-1 (play pieces).
  photos: ['https://www.cafeyab.com/guide/cafe-geek'],
  observed: 'Cafe Geek / کافه بازی گیک, No. 4 Third Alley off Sanaei, Karimkhan, Tehran. CafeYab pin within 8 m of the roster and Balad 5kijKwjOFkoaqs. Eight wooden chairs at a white table, three bell lamps, green window wall and plum curtains, grey tiled dado; five-tier game cases around a corner, miniature ledges and a potted ficus.',
  estimated: 'Historical interior views, including a 2018 image. Dimensions from chairs and boxes; the two views are joined here with the library by the door. Street opening, name label, ceiling and obscured surfaces inferred. Simplified packaging and miniatures; tile play from a separate tabletop view.',
  width: 3.56, depth: 6.68, entry: .9, eye: [.04, -3.04, -.21], aim: [.035, -5.28],
  solids: [[-1.72,-3.34,.06,3.34],[1.72,-3.34,.06,3.34],[0,-6.54,1.66,.14],
    [-.75,-.08,.985,.08],[1.59,-.08,.025,.08],[-1.49,-1.7,.17,1.6],
    [-.58,-.34,.76,.22],[-.13,-.75,.18,.19],[0,-5.24,1.07,.95],[0,-5.24,1.49,.25]],
};

const wall = 'plaster:#f5e7d4', dado = 'tile:#978d8c', trim = 'wood:#48291b';
const oak = 'wood:#733819', dark = 'wood:#281e1b', black = 'wood:#201d1c';
const sides = [-1, 1], tz = -5.24;

function pendant(b, x, z, y, color, wide = false) {
  b.disc('#241e1b',x,z,y+.24,.005,.005,2.36-y,6);
  b.disc('#312b24',x,z,2.565,.046,.046,.035,10);
  const r = wide ? .17 : .109;
  b.lathe(color,x,z,y,[[r,0],[r,.012],[.082,.159],[.074,.174],[.039,.209],[.03,.272],[.004,.276]],20);
  b.disc('glow:#fff3ce',x,z,y+.003,r-.005,r-.005,.005,16);
}

function windowWall(b) {
  // Broad dark casing, narrow wood casement between the two heavy drops.
  b.box(dark,.04,.12,-6.525,2.34,2.31,.062);
  b.box('#171218',.04,.17,-6.49,2.22,2.19,.018);
  b.box('wood:#673b21',.04,.18,-6.467,.699,2.08,.044);
  b.box('#352a25',.04,.268,-6.441,.482,1.898,.012);
  b.box('#191717',.04,.275,-6.433,.46,1.17,.008);
  b.box('glass:#46424a',.04,.272,-6.424,.466,1.88,.006);
  for (const s of sides) b.box('wood:#52301e',.04+s*.25,.248,-6.436,.031,1.94,.04);
  b.rod('#a38465',[-.013,2.18,-6.409],[-.013,1.808,-6.409],.002);
  b.ball('metal:#9d8064',-.013,1.803,-6.409,.008,.013,.008,6);
  b.box('metal:#321f18',.329,1.305,-6.434,.034,.155,.023);
  b.rod('metal:#af8563',[.329,1.418,-6.421],[.329,1.325,-6.38],.009);
  b.rod('metal:#bc9556',[-1.04,2.272,-6.393],[1.12,2.272,-6.393],.012);
  const plum = ['#2b101e','#401928','#502233','#441829','#331220','#25101a'];
  for (const s of sides) {
    b.box('#21191b',.04+s*1.126,.12,-6.452,.075,2.296,.086);
    const pleat = (i,h) => [.04+s*(.336+i*.018+.025*h),.125+h*2.15,
      -6.397+(.045-.022*h)*Math.cos(i*Math.PI/3)+.008*Math.sin(i/2)];
    for (let i=0; i<42; i++) {
      b.quad('fabric:'+plum[i%6],pleat(i,0),pleat(i+1,0),pleat(i+1,1),pleat(i,1));
      if (i%6===3) b.box('#311320',pleat(i,1)[0],2.239,-6.393,.036,.059,.044);
    }
  }
  b.box(dark,.04,2.346,-6.448,2.224,.075,.088);
  // Right return, high split unit and two low sockets.
  b.box(dark,1.6,.335,-5.87,.074,2.055,.95);
  b.box('#181419',1.556,.411,-5.87,.022,1.913,.816);
  b.box('glass:#412731',1.541,.417,-5.87,.004,1.901,.799);
  b.box('#eee4d4',1.542,2.297,-5.29,.226,.277,.855);
  b.box('#514940',1.425,2.315,-5.29,.014,.049,.757);
  b.box('#d6cbba',1.411,2.333,-5.29,.019,.012,.762);
  for (const z of [-4.78,-4.687]) {
    b.box('#e2d9c9',1.618,.435,z,.031,.083,.086);
    b.rod('#a49b92',[1.603,.478,z],[1.599,.478,z],.026,.025,10);
    for (const s of sides) b.box('#3d312c',1.597,.473,z+s*.01,.005,.009,.006);
  }
  b.rod('#d2c4b8',[-1.613,.244,-6.56],[-1.613,.244,-3.3],.016);
  b.rod('#d2c4b8',[-1.613,.244,-3.31],[-1.344,.244,-3.31],.016);
}

function chair(b, x, z, a, seat) {
  const c=Math.cos(a), s=Math.sin(a);
  const p=(u,y,v)=>[x+c*u+s*v,y,z+c*v-s*u];
  for (const i of sides) {
    b.rod(trim,p(i*.182,.002,-.178),p(i*.148,.43,-.141),.022,.03,4);
    b.rod(trim,p(i*.182,.002,.171),p(i*.147,.43,.128),.022,.029,4);
    const tip=p(i*.201,1.003,.236);
    b.rod(oak,p(i*.147,.425,.128),tip,.026,.026,6);
    b.disc('wood:#955630',tip[0],tip[2],.999,.026,.026,.006,8);
  }
  b.disc(trim,x,z,.367,.192,.192,.049,14);
  b.lathe('fabric:'+seat,x,z,.409,[[.196,0],[.214,.018],[.213,.048],[.19,.064],[0,.067]],16);
  // The two back rails bow out in plan and the stiles flare above the seat.
  for (const h of [.855,.985]) {
    const v=.128+(h-.425)*.187, r=h>.9?.201:.184;
    const q=(i,dy,dz)=>p(r*i,h+dy-.01*(1-i*i),v+.039*(1-i*i)+dz);
    for (let i=-1; i<1; i+=.4) {
      const j=i+.4;
      for (const t of sides) b.quad(oak,q(i,0,t*.011),q(j,0,t*.011),q(j,-.073,t*.011),q(i,-.073,t*.011));
      b.quad('wood:#aa6338',q(i,0,-.011),q(j,0,-.011),q(j,0,.011),q(i,0,.011));
    }
  }
}

function table(b) {
  b.box(trim,0,.593,tz,1.74,.116,.742);
  for (const i of sides) for (const j of sides)
    b.rod(oak,[i*.962,0,tz+j*.448],[i*.792,.71,tz+j*.32],.062,.083,4);
  b.box('#fffdf6',0,.705,tz,2.095,.067,.972);
  const colors=['#481f4e','#81142b','#9eb32c','#722839','#783960','#bea128','#c77c26','#d3ac28'];
  for (const s of sides) {
    for (const i of [-1,0,1]) chair(b,i*.536+s*.016,tz+s*.638,(s<0?Math.PI:0)-i*.044,colors[i+(s>0?1:4)]);
    chair(b,s*1.2,tz+.034,s*Math.PI/2+.033,colors[s<0?6:7]);
  }
  for (let i=0;i<3;i++) pendant(b,(i-1)*.471-.08,tz,2.006+i*.007,
    ['metal:#493f37','metal:#e59c19','metal:#787974'][i]);
  // Small island of interlocking cards and cutouts in black clips, as on the white table close-up.
  const pieces=['#944136','#2a5863','#d09141','#e3c88a','#495737'];
  for (let i=0;i<14;i++) {
    const x=(i%5-2)*.155+(i>9?.074:0),z=tz+(Math.floor(i/5)-1)*.107;
    b.box(i%3?'#865747':'#278282',x,.772,z,.152,.004,.105);
    for (const t of sides) {
      const u=x+t*.037;
      b.floor('#e7c596',u,z,.062,.084,.777);
      b.floor(pieces[(i+t+1)%5],u,z-.014,.045,.04,.778);
      for (let k=-1;k<=1;k++) b.floor('#d3b88d',u+k*.012,z-.008,.005,.01,.779);
      b.floor('#835840',u,z+.025,.031,.004,.778);
    }
    if (i%2) {
      b.box('#201a1b',x,.778,z,.039,.009,.016);
      const q=(u,y)=>[x+u,y,z+u*Math.cos(i*2)];
      b.quad(pieces[i%5],q(-.016,.786),q(.016,.786),q(.01,.83),q(-.01,.83));
      b.box('#f3d9b2',x,.789,z,.004,.033,.005);
      b.disc('#e0b583',x,z,.83,.008,.006,.014,6);
    }
  }
}

// Shelf coordinates: u along the shelf, v out from its back. Both bays have five tiers.
function library(b, main) {
  const w=main?2.16:1.108;
  const p=(u,y,v)=>main?[-1.66+v,y,-.854-u]:[-.238-u,y,-.12-v];
  const box=(k,u,y,v,a,h,d)=>b.box(k,...p(u,y,v),main?d:a,h,main?a:d);
  box(main?'plaster:#dda234':black,w/2,.01,.025,w,2.31,.05);
  box(black,w/2,0,.152,w,.084,.291);
  box(wall,w/2,2.298,.162,w,.302,.324);
  const inks={r:'#ba3223',k:'#20202a',y:'#ecb83c',o:'#ed7928',w:'#f3e4c3',b:'#284990',
    c:'#78adbf',g:'#61844a',a:'#b09470',p:'#573977',s:'#878b91',t:'#683f29'};
  // Colour runs read left to right, from floor to ceiling. Original foil/ink motifs, no cover art.
  const rows=main?['ywbrrrwwbrtgcwkwygwyptcbybawrg','kkktcrtkatggbyowoyrgkcgccbbptktw',
    'tcbycrkyoccbwwrsyb','okkwooktrwgrtrywgpbbwbpprkggkkk','rrkkwkwawkywyywwwcybyygrwrkkw']:
    ['brrwygwcgyrg','rbrkkwwrsyb','ggwcybwtrkwyw','rpbcwbygwwwgr','ycbwkaoyggar'];
  for (let j=0;j<5;j++) {
    const row=rows[j], y=.14+j*.436;
    box(black,w/2,y-.056,.177,w,.056,.298);
    for (const t of [.22,.77]) box(black,w*(t+.064*(j%2)),y,.089,.057,.381,.078);
    let start=.009;
    if (main && j===2) {
      box('#822f1a',.066,y,.18,.099,.321,.254);
      for (let i=0;i<3;i++) {
        box(['#29397a','#e89b31','#524835'][i],.343,y+i*.102,.186,.442,.098,.252);
        box(inks.w,.49,y+.012+i*.102,.314,.11,.07,.004);
        box(inks.y,.283,y+.043+i*.102,.314,.236,.024,.004);
      }
      start=.59;
    }
    const step=(w-start-.008)/row.length;
    const edge=i=>start+step*(i+(i===row.length||j===2&&i>=row.length-6?0:.176*Math.sin(i*2.39)));
    if (main && j===1) for (const i of [1,4]) {
      box(i===1?inks.r:inks.g,edge(i+1),y+.24,.194,.114,.032,.205);
      box(inks.w,edge(i+1),y+.25,.298,.061,.013,.004);
    }
    for (let i=0;i<row.length;i++) {
      const set=j===2&&i>=row.length-6, n=i*23+j*7, u=(edge(i+1)+edge(i))/2;
      const a=edge(i+1)-edge(i)-.004, v=set?.311:.311-(n%5)*.004;
      const h=set?.332:main&&j===1&&i<6?.24:(j<2?.236:.303)+(n%7)*.01;
      const paper=inks[row[i]], foil='wyca'.includes(row[i])?inks.t:n%4?inks.w:inks.y;
      box(paper,u,y,v-.102,a,h,.204);
      const pt=(x,l,t=1)=>p(u+x*a,y+l*h,v+t*.001);
      const face=(ink,x,l,d,r,t=1)=>b.quad(ink,pt(x,l,t),pt(x+d,l,t),pt(x+d,l+r,t),pt(x,l+r,t));
      if (set) { // Run of numbered editions with round medallions.
        for (const l of [.108,.27,.39,.51,.63,.75,.9]) {
          const r=l===.9?.245:.171, dot=t=>pt(r*Math.cos(t),l+r*a*Math.sin(t)/h);
          for(let k=0;k<6;k+=2) b.quad(l===.108?inks.w:inks.k,dot(k*.7854),dot((k+1)*.7854),dot((k+2)*.7854),dot(5.4978));
          if (l>.11) face(inks.w,-.05,l-.018,.1,.036,2);
        }
        continue;
      }
      const badge=inks['ygrbwak'[n%7]], band=inks['byckgr'[n%6]];
      face(band,-.485,.009,.97,.054+(n%4)*.03);
      face(foil,-.22,.037,.44,.022,2);
      face(n%2?foil:band,-.43,.963,.86,.022);
      const m=n%3;
      if(m===1) face(badge,-.46,.242,.92,.491);
      if(m===2) b.quad(band,pt(-.48,.055),pt(.48,.196),pt(.48,.311),pt(-.48,.185));
      for (let f=0;f<5+m;f++) face(foil,-.2+(f*n%3)*.06,.248+f*.069,.17+(f+n)%4*.065,.028+(n+f)%3*.014,2);
      b.quad(badge,pt(-.41,.822),pt(-m*.159,.711),pt(.41,.809),pt(m*.151,.944));
      face(foil,-.084,.794,.168,.044,2);
    }
  }
}

function ledges(b) {
  for (let j=0;j<3;j++) {
    const y=1.05+j*.239;
    b.box(black,-.029,y-.067,-.476,.44,.067,.135);
    for (let i=0;i<6-j;i++) {
      const x=-.201+i*.349/(5-j), h=.045+((i*3+j)%5)*.012;
      const c=['#614639','#35445a','#ae7735','#5f1925','#44323f','#b8a774'][i+j];
      b.disc('#322322',x,-.486,y,.023,.022,.008,7);
      b.rod(c,[x,y+.008,-.486],[x,y+h,-.486],.018,.012,6);
      b.ball(i%2?c:'#cc9961',x,y+h+.008,-.486,.011,.014,.011,5);
      b.rod(c,[x-.021,y+h*.68,-.486],[x+.022,y+h*.85,-.486],.007,.006,5);
    }
  }
  const x=-.13,z=-.733;
  b.lathe('stone:#e4dccf',x,z,0,[[.128,0],[.173,.065],[.18,.143],[.16,.221],[.144,.229],[.14,.20]],20);
  for(let i=0;i<6;i++) {
    const r=.18-.002*(i-2)**2;
    b.lathe('#d0c4b5',x,z,.071+i*.023,[[r,0],[r+.002,.005],[r,.009]],14);
    const t=i*Math.PI/3;
    b.rod('wood:#997453',[x+.083*Math.cos(t),.212,z+.083*Math.sin(t)],[x,.34,z],.034,.023,6);
  }
  b.disc('#fff4dd',x,z,.192,.15,.15,.024,16);
  for(let i=0;i<9;i++) {
    const t=i*2.4,c=Math.cos(t),s=Math.sin(t),h=.73-.038*i;
    const p=(d,u,r)=>[x+c*(.23*d+r)-s*u,.326+h*d,z+s*(.23*d+r)+c*u];
    b.rod('#61512c',p(0,0,0),p(.989,0,0),.014,.003,5);
    for (let d=.19;d<1;d+=.077) for(const side of sides) {
      const tip=p(d+.043,side*.082,.026);
      b.quad(['#24441d','#485c1b','#355328'][i%3],p(d,0,0),p(d,side*.045,.026),tip,p(d+.024,side*.044,.008));
      b.quad('#33451b',p(d,0,0),p(d+.024,side*.044,.008),tip,p(d+.057,side*.036,-.006));
    }
  }
}

export function draw(b, sign) {
  b.box('wood:#634530',0,-.095,-3.34,3.56,.09,6.68);
  const boards=['wood:#996f48','wood:#a27954','wood:#98724f','wood:#9e7750'];
  for (let i=0;i<24;i++) for (let z=0,j=0;z<6.68;j++) {
    const d=Math.min(6.68-z,j?1.52:1.45-i%4*.336);
    b.floor(boards[(i*3+j)%4],(i-11.5)*.139,-z-d/2,.137,d-.002,0); z+=d;
  }
  b.box(wall,0,2.6,-3.34,3.56,.146,6.68);
  b.box('plaster:#518817',0,0,-6.6375,3.32,2.6,.085);
  b.box(dado,0,.13,-6.578,3.32,.951,.034);
  b.box(trim,0,0,-6.571,3.32,.13,.048);
  for(const s of sides) b.box(wall,s*1.72,0,-3.34,.12,2.6,6.68);
  for(const [x,z,d] of [[1.66,-3.34,6.44],[-1.66,-4.937,3.246],[-1.35,-3.164,.3],[-1.35,-.487,.734]]) {
    const m=Math.sign(x);
    if (x===-1.35) b.box(wall,-1.505,0,z,.31,2.6,d);
    b.box(dado,x-m*.012,.13,z,.024,.951,d);
    b.box(trim,x-m*.02,0,z,.04,.13,d);
  }
  b.box(wall,-.73,0,-.06,1.86,2.6,.12);
  b.box(wall,1.63,0,-.06,.06,2.6,.12);
  b.box(wall,.9,2.28,-.06,1.4,.32,.12);
  for (const s of sides) b.box(trim,.9+s*.68,0,-.062,.043,2.28,.116);
  b.box(trim,.9,2.227,-.06,1.32,.053,.118);
  sign(.9,2.444,.006,1.04,.244,'کافه گیک','','transparent','#342725',0);
  b.box(wall,-.02,0,-.26,.436,2.6,.28);
  b.box(dado,-.02,.13,-.411,.436,.951,.022);
  b.box(trim,-.02,0,-.417,.436,.13,.034);
  library(b,true); library(b,false); ledges(b);
  pendant(b,-1.052,-1.79,2.19,'metal:#32282a',true);
  windowWall(b);
  table(b);
}
