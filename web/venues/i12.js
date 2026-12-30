// The cut-off corner is the local front: Yeganeh runs off left, Iranshahr right.
const { sin, cos, PI } = Math, sides = [-1, 1], turn = PI / 4;
const frame = (x, z, a = 0) => (u, y, v) => [x + u*cos(a) + v*sin(a), y, z - u*sin(a) + v*cos(a)];
const wing = s => frame(s*1.35, -.7, s*turn);
const banquet = frame(-.72, -6.47, turn);
const tables = [], chairs = [], solids = [
  [0,-9.21,5.6,.09], [-1.17,-1.47,.46,.24], [2.23,-.52,.71,.3],
  [-3.04,-7.95,.26,.26], [-4.18,-8.51,.92,.44], [-4.76,-4.89,.38,.35], [-4.76,-6.27,.39,.61],
];
for (const s of sides) {
  solids.push([s*5.26,-6.84,.12,2.28], [s*1.08,-.47,.39,.43]);
  for (let i=0; i<10; i++) solids.push([s*(1.55+i*.39),-.9-i*.39,.27,.27]);
  for (let i=0; i<4; i++) chairs.push([...banquet(i*.84-1.26,0,s*.81),turn+(s>0?PI:0),i+1]);
}
for (let i=-3; i<=3; i++) {
  const [x,,z] = banquet(i*.46,0,0);
  solids.push([x,z,.53,.53]);
}
// t along a shop window, d in from it. The two armchair pairs face along the glass.
for (const [s,t,d,style] of [[1,1.39,.82,1],[1,4.12,.82,1],[1,2.31,2.28,0],
  [1,3.7,2.47,2],[1,5.1,2.48,0],[-1,1.54,1.1,0],[-1,2.94,1.1,0],[-1,4.39,1.1,0]]) {
  const [x,,z] = wing(s)(s*t,0,-d), a = s*turn + (style ? PI/2 : 0);
  tables.push([x,z,a,style]);
  solids.push([x,z,.36,.36]);
  for (const j of sides) chairs.push([...frame(x,z,a)(0,0,j*(style===1?.78:.6)),
    a+(j>0?PI:0),style===1?5:s<0 && t<4 && j<0?6:0]);
}
for (const [x,,z,,type] of chairs) solids.push([x,z,type>=5?.31:.22,type>=5?.31:.22]);

export const venue = {
  name: 'Tehroon Cafe', fa: 'کافه طهرون',
  // Tripadvisor photo-o/1a/5c/8e/{33 store-front,37 interior,3b service},
  // 1a/64/8f/{c0,c4 interior}, 1a/88/66/48 late-served-at-tehroon.
  photos: ['https://www.tripadvisor.com/Restaurant_Review-g293999-d19735889-Reviews-Tehroon_Cafe-Tehran_Tehran_Province.html'],
  observed: 'No. 231 Iranshahr, Karimkhan: Yeganeh Alley plate in the storefront photograph at the mapped corner, Persian name on both fascia and menu. Splayed glazed sides, panelled doors, flower trolley, exposed brick piers, gallery rail, hanging CRT sets, clover floor, red armchairs, mixed chairs at the long table, brass milk-glass lamps.',
  estimated: 'Historical Tehroon fit-out; AM:PM is separately listed at this address. Both leaves propped open for access. Scale from the doorway and tables, return lengths, rear enclosure and gallery extent inferred. Street plate and trolley brought up to the threshold.',
  width: 11.2, depth: 9.3, entry: 0, eye: [-.13,5.35,.105], aim: [0,-1.2], solids,
};

export function draw(b, sign) {
  const blue='wood:#304351', edge='wood:#526473', ink='metal:#242229', brass='metal:#be8849',
    brick='brick:#b78260', oak='wood:#945d39', dark='wood:#512e22', ivory='wood:#d7bf98',
    light='glow:#ffdc97', glass='glass:#b9daea', velvet='fabric:#ad2943';
  const box = (...args) => b.box(...args);
  const pane = (p,m,x,y,z,w,h) => b.quad(m,p(x-w/2,y,z),p(x+w/2,y,z),p(x+w/2,y+h,z),p(x-w/2,y+h,z));
  function block(p,m,x,y,z,w,h,d) {
    const corners = H => [p(x-w/2,H,z-d/2),p(x-w/2,H,z+d/2),p(x+w/2,H,z+d/2),p(x+w/2,H,z-d/2)];
    const lo=corners(y), hi=corners(y+h);
    b.quad(m,...hi);
    for (let i=0; i<4; i++) b.quad(m,lo[i],lo[(i+1)%4],hi[(i+1)%4],hi[i]);
    b.quad(m,...lo.reverse());
  }
  box('concrete:#a39b8d',0,-.12,-4.65,11.2,.117,9.3);
  const slab = (m,y) => {
    b.quad(m,[-1.35,y,-.7],[1.35,y,-.7],[5.26,y,-4.61],[-5.26,y,-4.61]);
    b.floor(m,0,-6.95,10.52,4.68,y);
  };
  slab('stone:#66686a',0);
  slab('#352f2d',4.56);
  box(brick,0,0,-9.21,10.7,4.8,.18);
  box(blue,0,0,-9.074,10.32,.89,.093);
  box(edge,0,.89,-9.071,10.32,.062,.15);
  // Pale four-lobed repeats laid on the two street axes.
  for (let i=0; i<21; i++) for (let j=-13; j<=13; j++) {
    const x=j*.37, z=-1.05-i*.37;
    if ((i+j)%2 || Math.abs(x) > -z+.21) continue;
    for (let n=0; n<4; n++) {
      const p=frame(x,z,n*PI/2), q=(u,v)=>p(u,.003,v);
      for (const s of sides) b.quad('#d6d2c8',q(.091*s,.072),q(.062*s,.084),q(.039*s,.159),q(.059*s,.196));
      b.quad('#d6d2c8',q(-.059,.196),q(-.039,.159),q(.039,.159),q(.059,.196));
    }
    b.floor('#e7dec9',x,z,.047,.047,.003);
  }
  // Three adjoining fascia runs, with swan-neck spot shades and trailing greenery.
  for (const s of [-1,0,1]) {
    const p=wing(s), x=s*2.75, w=s?5.5:2.7;
    block(p,blue,x,3.75,0,w,.27,.42);
    block(p,'metal:#c6a567',x,3.94,.09,w+.14,.56,.4);
    block(p,brass,x,4.45,.09,w+.17,.045,.45);
    block(p,'metal:#756658',x,4.5,-.05,w,.61,.21);
    for (let u=-w/2; u<w/2; u+=.676) pane(p,'#3f352a',x+u,4.5,.057,.011,.61);
    for (let i=-1; i<=1; i++) {
      const u=x+i*w*.31, [a,,c]=p(u,0,.42);
      b.rod(ink,p(u,4.46,.27),[a,4.48,c],.016,.016,5);
      b.lathe(ink,a,c,4.358,[[.104,0],[.082,.027],[.026,.047],[.023,.133]],8);
      b.disc(light,a,c,4.339,.067,.067,.019,8);
    }
    if (!s) continue;
    const [a,,c]=p(x,0,.3);
    sign(a,4.18,c,2.8,.47,venue.fa,'','transparent','#543922',s*turn);
    for (let i=0; i<86; i++) {
      const u=s*(.02+i*.061);
      for (let n=0; n<2+3.4*Math.max(0,cos(i*.47)); n++) {
        const v=.34+.047*cos(i*13+n), y=4.57-.082*n+.048*sin(i*7+n);
        b.quad(['#3e5229','#607431','#778840'][i%3],p(u-.055,y,v),p(u,y-.116,v+.035),
          p(u+.076,y+.013,v),p(u-.022,y+.049,v-.052));
      }
    }
  }
  // Squared, stepped lettering copied as relief from the fascia and printed menu.
  const logo = [[0,0,25,4],[0,4,5,8],[20,4,5,11],[9,7,6,3],[28,0,11,4],[34,4,5,12],
    [28,6,6,4],[28,10,4,6],[28,15,6,2],[42,0,8,4],[46,4,4,12],[50,6,33,4],
    [56,0,10,3],[56,3,4,3],[62,3,4,3],[56,10,4,6],[62,10,4,6],[56,15,10,2],
    [71,10,4,10],[79,10,4,5],[75,13,4,2],[87,6,18,4],[87,10,4,5],[83,12,4,3],
    [95,10,3,4],[102,10,3,4],[95,13,10,2],[98,17,5,2],[108,6,11,4],[108,10,4,10],[115,10,4,4]];
  for (const [x,y,w,h] of logo) box('metal:#87562e',(x+w/2-61)*.0196,3.975+y*.02,-.365,w*.0196,h*.02,.09);
  b.rod('metal:#87562e',[1.07,4.289,-.36],[1.253,4.36,-.36],.033,.033,4);
  const front=frame(0,-.7);
  pane(front,glass,0,2.94,0,2.12,.81);
  sign(0,3.43,-.716,2.06,.29,'','Tehroon Cafe','transparent','#28252a',PI);
  box(blue,0,2.82,-.7,1.56,.12,.17);
  box(edge,0,2.91,-.595,1.59,.035,.05);
  for (const s of sides) {
    pane(front,glass,s*.918,0,0,.282,2.94);
    box(blue,s*.736,0,-.7,.095,2.83,.17);
    box(edge,s*.766,.01,-.595,.034,2.9,.05);
    box(blue,s*1.23,0,-.683,.367,3.85,.29);
    for (const j of sides) box(edge,s*1.23+j*.145,.03,-.52,.034,3.73,.062);
    const door=frame(s*.692,-.638,-s*.8);
    block(door,blue,s*.34,.02,0,.68,2.79,.075);
    for (const [y,h] of [[.18,.59],[.83,1.23],[2.12,.57]]) {
      for (const side of sides) {
        block(door,edge,s*.34,y,side*.046,.515,h,.022);
        block(door,'wood:#1c303c',s*.34,y+.031,side*.061,.46,h-.062,.016);
        block(door,blue,s*.34,y+.063,side*.077,.402,h-.126,.029);
      }
    }
    for (const y of [.96,1.4]) b.rod(brass,door(s*.605,y,.03),door(s*.605,y,.132),.023,.019,6);
    b.rod(brass,door(s*.605,.96,.13),door(s*.605,1.4,.13),.016,.016,7);

    const p=wing(s);
    box('plaster:#e8d9c5',s*5.26,0,-6.85,.21,4.8,4.68);
    box(blue,s*5.124,0,-6.85,.07,.18,4.68);
    pane(p,glass,s*2.74,.71,0,5.4,3.1);
    block(p,blue,s*2.75,0,0,5.5,.76,.17);
    block(p,edge,s*2.75,.747,-.027,5.51,.052,.25);
    for (const u of [.16,...(s===1?[2.76]:[3.87]),5.41]) {
      block(p,brick,s*u,0,-.114,.242,4.56,.28);
      block(p,blue,s*u,0,.068,.25,3.83,.095);
      block(p,edge,s*u,.07,.126,.19,3.65,.03);
      const [x,,z]=p(s*u,0,-.32);
      b.ball(light,x,2.83,z,.07,.092,.07,6);
    }
    for (const [a,c] of (s>0?[[.3,2.62],[2.9,5.27]]:[[.3,3.73],[4,5.27]])) {
      block(p,edge,s*(a+c)/2,.16,.093,c-a-.04,.48,.034);
      pane(p,blue,s*(a+c)/2,.195,.112,c-a-.116,.408);
      block(p,ink,s*(a+c)/2,.782,-.105,c-a,.13,.2);
      for (let i=a; i<c; i+=.064) {
        const y=.92+.05*sin(i*16);
        b.quad(i%1<.3?'#a66148':'#5f653d',p(s*i,.86,-.18),p(s*i+.1,y+.09,-.12),p(s*i+.038,y,-.022),p(s*i-.05,.86,-.08));
      }
    }
    for (const [t,y] of [[0,3.04],[.18,2.68],[s>0?2.76:3.87,2.68]]) {
      const f=t?p:front, u=s*(t||1.23), [x,,z]=f(u,0,.365);
      b.rod(ink,f(u,y+.19,.12),f(u,y+.27,.365),.018,.016,5);
      b.lathe(ink,x,z,y-.244,[[0,0],[.032,.053],[.073,.117]],6);
      b.lathe(light,x,z,y-.13,[[.07,0],[.124,.202]],6);
      b.lathe(ink,x,z,y+.071,[[.14,0],[.135,.018],[.035,.112],[.013,.2]],6);
      for (let i=0; i<6; i++) {
        const a=i*PI/3;
        b.rod(ink,[x+.07*cos(a),y-.13,z+.07*sin(a)],[x+.126*cos(a),y+.073,z+.126*sin(a)],.006,.006,3);
      }
    }
  }
  // Pipe rack of deep-backed CRTs; some face outside, others inside the cafe.
  const p=wing(1);
  for (const u of [.3,2.69,5.26]) {
    b.rod(ink,p(u,1.94,-.391),p(u,4.56,-.391),.022,.022,6);
    for (let i=0; i<3; i++) block(p,ink,u,2.035+i*.58,-.39,.047,.044,.38);
  }
  for (let i=0; i<3; i++) {
    const y=2.07+i*.58;
    for (const v of [-.25,-.53]) b.rod(ink,p(.3,y,v),p(5.3,y,v),.018,.018,6);
    for (const u of [[1.82,3.65,4.72],[.93,3.22,4.05,4.96],[1.55,3.35,4.63]][i]) {
      const dir=sin(u*7+i)>0?1:-1, w=u<2||i===2?.51:.41;
      block(p,'#1d1b20',u,y+.018,-.39+dir*.083,w,.36,.205);
      block(p,'#343339',u,y+.058,-.39-dir*.095,w*.77,.27,.165);
      pane(p,'#253541',u,y+.053,-.39+dir*.188,w*.86,.29);
      const bands=i===0?['#216a92','glow:#7ac4e8']:['#eede94','#40e3ea','#3ec459','#d16cba','#b23435','#154ea7'];
      bands.forEach((m,j)=>pane(p,m,u+w*.81*((j+.5)/bands.length-.5),y+.19,-.39+dir*.192,w*.81/bands.length,.138));
    }
  }

  // Gallery visible through the left vitrine, with iron balusters, exposed duct and brick post.
  box('concrete:#cfb893',-4.1,2.6,-6.95,2.1,.35,4.34);
  box('concrete:#cfb893',1.04,2.6,-8.66,8.18,.35,.9);
  sign(-4.09,2.767,-4.769,1.47,.279,venue.fa,'','transparent','#3d3025');
  for (const [x,z,a,w] of [[-4.1,-4.83,0,2.07],[-3.1,-6.52,PI/2,3.45],[1.04,-8.26,0,8.17]]) {
    const f=frame(x,z,a);
    block(f,ink,0,3.83,0,w,.054,.06);
    for (let i=-w/2; i<w/2; i+=.145) {
      pane(f,ink,i,2.95,0,.025,.88);
      b.quad(ink,f(i,2.95,-.012),f(i,2.95,.012),f(i,3.83,.012),f(i,3.83,-.012));
    }
  }
  box(brick,-3.04,0,-7.95,.42,4.56,.42);
  box(blue,-3.04,0,-7.95,.49,1.21,.49);
  box(edge,-3.04,1.2,-7.95,.55,.062,.55);
  b.rod(ink,[-3.58,2.275,-9.1],[-3.58,2.275,-4.9],.26,.26,16);
  b.rod(brass,[-3.58,2.275,-4.93],[-3.58,2.275,-4.91],.283,.283,16);
  box(dark,-4.18,0,-8.51,1.81,1.05,.86);
  box(ink,-4.76,0,-6.27,.74,2.005,1.21);
  box('#486060',-4.36,.18,-6.27,.056,1.71,1.14);
  for (const z of [-5.98,-6.56]) box('#c1cabb',-4.322,.3,z,.029,1.51,.49);
  for (let i=0; i<10; i++) box('#9e988e',-4.73,1.26+i*.043,-5.653,.48,.012,.03);
  for (const y of [.15,.52,.9,1.28]) box(oak,-4.76,y,-4.89,.74,.032,.58);
  for (const s of sides) for (const j of sides) box(ink,-4.76+.346*s,0,-4.89+.26*j,.028,1.39,.028);
  box(ivory,-1.17,0,-1.47,.84,.945,.434);
  box('wood:#b39977',-1.17,.09,-1.244,.718,.698,.04);
  box(ivory,-1.17,.13,-1.218,.64,.62,.03);
  for (const y of [.035,.872,.951]) box(ivory,-1.17,y,-1.47,.91,.048,.5);
  box(ink,-1.13,1,-1.47,.049,.18,.084);
  box(ink,-1.13,1.11,-1.48,.42,.26,.046);
  for (const [x,z] of [[0,-2.16],[2.91,-4.52]]) {
    b.rod(ink,[x,3.69,z],[x,4.57,z],.018,.018,6);
    b.lathe(ink,x,z,3.16,[[.055,0],[.46,.101],[.46,.13]],16);
    for (let i=0; i<24; i++) {
      const a=i*PI/12, v=(r,h,d)=>[x+r*cos(a)-d*sin(a),h,z+r*sin(a)+d*cos(a)];
      b.quad('#cfb894',v(.45,3.27,-.01),v(.45,3.27,.01),v(.12,3.54,.01),v(.12,3.54,-.01));
      b.quad('#cfb894',v(.12,3.54,-.01),v(.12,3.54,.01),v(.073,3.92,.01),v(.073,3.92,-.01));
      if (i%3===0) {
        const [u,,w]=v(.57,0,0);
        b.rod(ink,v(.42,3.22,0),v(.57,3.32,0),.014,.014,4);
        b.lathe(light,u,w,3.32,[[.021,0],[.038,.052],[0,.124]],6);
      }
    }
  }

  function lamp(x,z,y) {
    b.lathe(brass,x,z,y,[[.092,0],[.058,.031],[.023,.104],[.081,.154],[.073,.202],[.03,.22],[.117,.256]],10);
    b.lathe('glow:#ffe6b4',x,z,y+.256,[[.116,0],[.129,.032],[.112,.079],[.04,.132],[.061,.168]],12);
  }
  function flowers(x,z,y,m) {
    b.lathe(m,x,z,y,[[.045,0],[.053,.092],[.021,.133],[.02,.18]],7);
    for (let i=-1; i<=1; i++) {
      b.rod('#47603b',[x,y+.16,z],[x+i*.047,y+.275-.022*i,z],.004,.003,3);
      b.lathe(i?'#e79a3d':'#fff0c1',x+i*.047,z,y+.238-.022*i,[[.009,0],[.041,.048],[0,.051]],6);
    }
  }
  block(banquet,dark,0,.679,0,3.48,.065,1.02);
  block(banquet,oak,0,.744,0,3.54,.043,1.06);
  for (const s of sides) {
    for (const j of sides) block(banquet,dark,1.55*s,0,.412*j,.098,.69,.098);
    const [x,,z]=banquet(s*1.014,0,0);
    lamp(x,z,.787);
  }
  block(banquet,ivory,0,.787,0,.82,.02,.146);
  for (const s of [-1,0,1]) {
    const [x,,z]=banquet(s*.265,0,0);
    flowers(x,z,.807,s?'#a54130':'#6d8d6a');
  }
  for (const [x,z,a,style] of tables) {
    const f=frame(x,z,a);
    b.lathe(dark,x,z,0,[[.224,0],[.193,.035],[.064,.09],[.119,.32],[.062,.426],[.049,.61],[.123,.69]],8);
    if (style) b.disc(oak,x,z,.69,.39,.39,.051,20);
    else block(f,oak,0,.69,0,.713,.051,.694);
    const [u,,v]=f(.141,0,.094);
    if (style===1) lamp(u,v,.741);
    else block(f,ivory,.13,.741,.11,.119,.099,.063);
    flowers(x-.114,z-.08,.741,style===1?'#a41828':'#286981');
    if (style) {
      b.disc('#f3e5d7',x,z+.22,.742,.084,.084,.01,9);
      b.lathe('#fef1de',x,z+.22,.752,[[.031,0],[.047,.082],[.041,.082]],8);
      b.disc('#492513',x,z+.22,.817,.041,.041,.01,8);
    }
  }
  // Facing +local Z; flared legs, tufted wings, oval backs, spindles and bentwood hoops.
  for (const [x,,z,a,type] of chairs) {
    const f=frame(x,z,a), wide=type>=5, r=wide?.256:.181, m=wide?(type===5?velvet:'fabric:#a55b52'):dark;
    for (const s of sides) for (const j of sides)
      b.rod(dark,f(s*(r+.046),0,j*(r+.045)),f(s*r,.431,j*r),.017,.03,4);
    block(f,m,0,.39,0,r*2.32,.081,r*2.34);
    if (wide) {
      block(f,m,0,.443,-.247,.622,.565,.119);
      for (const s of sides) block(f,m,s*.269,.465,.023,.106,.183,.525);
      for (let i=-1; i<=1; i++) for (const y of [.729,.877]) pane(f,'#611d32',i*.151,y,-.184,.028,.026);
    } else if (type && type!==3) {
      const color=['','fabric:#78733e','fabric:#a37844','','fabric:#d6c6a9'][type];
      for (let i=-5; i<5; i++) {
        const pt=(j,q)=>f(q*.226*cos(j*.31),.714+Math.abs(q)*.339*sin(j*.31),-.237);
        for (const s of sides) b.quad(dark,pt(i,s),pt(i+1,s),pt(i+1,s*.87),pt(i,s*.87));
        b.quad(color,pt(i,-.87),pt(i,.87),pt(i+1,.87),pt(i+1,-.87));
      }
    } else {
      for (const s of sides) b.rod(dark,f(s*.16,.445,-.165),f(s*.193,.815,-.183),.018,.018,4);
      if (type===3) for (let i=-2; i<=2; i++) b.rod(oak,f(i*.061,.45,-.18),f(i*.065,.8,-.212),.011,.011,4);
      for (let i=-3; i<3; i++) {
        const pt=(j,y)=>f(.219*sin(j*.388),y,-.244*cos(j*.388));
        b.quad(dark,pt(i,.776),pt(i+1,.776),pt(i+1,.828),pt(i,.828));
        if (!type) b.quad('fabric:#c58447',pt(i,.68),pt(i+1,.68),pt(i+1,.776),pt(i,.776));
      }
    }
  }
  // Iron handcart at the threshold. The small lamps sit on its upper rail.
  for (const z of [-.732,-.317]) {
    for (const x of [1.907,2.669]) b.rod(ink,[x,.14,z-.022],[x,.14,z+.022],.14,.14,10);
    b.rod(ink,[1.953,.247,z],[1.62,.76,z],.018,.018,5);
    box(ink,2.282,.552,z,1.13,.027,.028);
    for (const x of [1.765,2.79]) box(ink,x,.216,z,.027,.351,.027);
    for (const x of [1.775,2.784]) {
      b.lathe(ink,x,z,.58,[[.062,0],[.041,.046],[.034,.14],[.067,.177],[.025,.211]],6);
      b.lathe(light,x,z,.617,[[.03,0],[.053,.037],[.039,.109]],6);
    }
  }
  box(ink,2.28,.222,-.524,1.154,.035,.46);
  for (const x of [1.92,2.26,2.6]) {
    b.lathe('stone:#a86743',x,-.52,.257,[[.111,0],[.146,.217],[.15,.252]],8);
    for (let i=0; i<14; i++) {
      const a=i*2.4, f=frame(x,-.52,a);
      b.quad(i%3?'#576d39':'#d54235',f(-.072,.489,0),f(.044,.481,.025),f(.082,.596,.116),f(0,.62+.08*sin(i),.18));
    }
  }
  box('#e2d9bf',1.592,0,-.13,.046,2.32,.046);
  sign(1.295,2.13,-.101,.63,.286,'کوچه یگانه','YEGANEH ALLEY','#17274e','#fff4d8',0);
}
