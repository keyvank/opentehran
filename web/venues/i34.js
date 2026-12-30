// Torre, upstairs on the corner of Momayyez and Asem Torabi.
export const venue = {
  name: 'Torre Cafe', fa: 'کافه طُرّه',
  photos: [
    'https://neshan.org/maps/places/9c011f9b170b027ac9a69070ba83eee2', // 6895871 & 8345085 balcony, 12157118 corner, 11726613 drinks/lamp
    'https://balad.ir/p/1aO1imMU2v7Wex/gallery', // poi_photo-1963878 round lightbox, also Neshan 4765222
  ],
  observed: 'No. 24 Ardalan–Momayyez, Iranshahr, Tehran: Neshan name, pin and phone match OSM 11343311661, and the same طُرّه disc appears on Balad. Day and night views down the planted balcony show a split live-edge counter, green wraparound seats interspersed with patterned black chairs, black sliding glass, pale end panels and grille, pendant lights, suspended pots and a curtain of tiny lights under the clear eave.',
  estimated: 'The walkable slice brings the upstairs terrace down to grade, opening a passage beside the round sign in place of the unseen stair approach. Sizes, sign position, far end and seat spacing estimated from gallery previews. Only glimpses through the glass and a tabletop view inform the inner room; its depth and layout are inferred.',
  width: 9.6, depth: 6.2, entry: -3.44,
  eye: [-3.48, -.965, -.125], aim: [3.1, -1.15],
  solids: [
    [0,-6.11,4.8,.09], [-4.72,-3.1,.08,3.1], [4.72,-3.1,.08,3.1],
    [-4.43,-.15,.37,.15], [.99,-.53,3.81,.53], [.74,-1.32,3.39,.29],
    [4.47,-1.69,.17,1.1], [.9,-2.82,3.74,.045],
    [-1.52,-4.95,1.17,.54], [1.59,-4.95,1.17,.54],
  ],
};

const { sin, cos, PI } = Math, tau = 2*PI;
const iron = 'metal:#262428', cream = 'plaster:#e2d6c3', oak = 'wood:#78452e';
const leaf = ['#688635','#a3ac4b','#41662b','#87a339','#375731'];

// Upholstery rises continuously from the seat lip, over the arms, to the high back.
function chair(b,x,z,wire,turn=0) {
  const p = (u,h,v) => [x+u*cos(turn)+v*sin(turn),h,z+v*cos(turn)-u*sin(turn)];
  const y = turn ? .44 : .65;
  for (const i of [-1,1]) for (const j of [-1,1]) {
    b.rod(iron,p(i*.207,0,j*.199),p(i*.135,y,j*.14),.012,.019,5);
    b.rod('metal:#918e85',p(i*.19,y*.22,j*.18),p(-i*.158,y*.72,j*.155),.005,.005,4);
  }
  const ring = (a,r,h) => p(r*cos(a),h,r*sin(a)*.94);
  if (wire) {
    b.disc(iron,x,z,y-.028,.253,.243,.042,16);
    b.disc('fabric:#f6e5cb',x,z,y+.014,.245,.238,.042,20);
    for (let i=0;i<12;i++) {
      const a=i*tau/12, q=(r,t=0)=>ring(a+t,r,y+.057);
      b.quad('#352935',q(.032),q(.115,-.24),q(.19),q(.115,.24));
      b.quad('#49333b',q(.155,.25),q(.204,.08),q(.233,.25),q(.204,.42));
      if (i<6) {
        const t=-a, s=t-PI/6;
        b.rod(iron,ring(t,.26,y+.27),ring(s,.26,y+.27),.014,.014,5);
        b.rod(iron,ring(t,.24,y),ring(s,.26,y+.27),.007,.007,4);
      }
    }
    for (const s of [-1,1]) b.rod(iron,p(s*.247,y,.08),p(s*.26,y+.27,0),.012);
    return;
  }
  const green='fabric:#305948';
  b.lathe(green,x,z,y-.025,[[0,0],[.202,0],[.235,.03],[.236,.076],[.195,.089],[0,.098]],18,.96);
  const section = a => {
    const f=(1-sin(a))*.5, h=.068+.136*f+.296*f**4*(2-f**4), v=-.072*f*f;
    return [[.203,-.023,0],[.247,.018,0],[.268,h-.025,v],[.253,h,v],[.223,h-.005,v],[.205,.052,0]].map(
      ([r,d,o])=>p(r*cos(a),y+d,r*sin(a)*.95+o));
  };
  for (let i=0;i<24;i++) {
    const a=section(i*tau/24), c=section((i+1)*tau/24);
    for (let j=0;j<5;j++) b.quad(j===3?'fabric:#446954':green,a[j],c[j],c[j+1],a[j+1]);
  }
}

// The back edge is bark, not a straight rail. Keep the three separate lengths
// and the long dark checks in the pale polished top.
function bar(b) {
  const y=1.01, edge=x=>-.989+.025*sin(x*3.1)+.019*sin(8*x)+.009*cos(x*18);
  const point=(x,d,h=y)=>[x,h,edge(x)+d];
  for (const [a,c] of [[-2.82,-.68],[-.673,1.91],[1.917,4.30]]) {
    const cut=x=>[[x,y,-.817],point(x,.056),point(x,.009),point(x,0,y-.015),point(x,.01,y-.085),[x,y-.085,-.294],[x,y,-.294]];
    const lEnd=cut(a), rEnd=cut(c);
    b.quad('wood:#bb997a',lEnd[6],rEnd[6],rEnd[0],lEnd[0]);
    for (let j=0;j<18;j++) {
      const l=cut(a+(c-a)*j/18), r=cut(a+(c-a)*(j+1)/18);
      ['#bb997a','#cba882','#b78d67','#a26a43','#97603f','#97603f'].forEach((col,k)=>{
        b.quad('wood:'+col,l[k],r[k],r[k+1],l[k+1]);
      });
    }
    for (const x of [a,c]) b.quad('wood:#9c724d',[x,y,-.294],point(x,.009),point(x,.01,y-.085),[x,y-.085,-.294]);
    for (let k=0;k<6;k++) {
      const grain=(i,s)=>{
        const x=a+(c-a)*i/22;
        return [x,y+.001+k*.00015,-.834+.084*k+.023*sin(3*x+k)+.013*sin(9*x+2*k)+.005*sin(21*x)+s*(.004+.003*sin(4*x+k))];
      };
      for (let i=0;i<22;i++) b.quad(k===2?'#72472c':'#b78863',grain(i,0),grain(i+1,0),grain(i+1,1),grain(i,1));
    }
  }
  for (const x of [-2.15,-.48,1.68,3.68]) {
    b.box(iron,x,.87,-.605,.042,.055,.61);
    b.rod(iron,[x,.42,-.34],[x,.90,-.84],.023,.023,4);
    b.box('metal:#614638',x,1.013,-.67,.044,.004,.119);
  }
}

function foliage(b,x,y,z,k,r) {
  for (let j=0;j<7;j++) {
    const a=k+j*2.4, u=r*cos(a), v=r*sin(a), h=r*(.45+.50*sin(6*k+j));
    const pt=(s,t,w)=>[x+u*s-v*t,y+h*s+w*r,z+v*s+u*t];
    b.quad(leaf[(k+j)%5],[x,y,z],pt(.42,-.29,.34),pt(1,0,0),pt(.43,.29,.26));
  }
}

function terrace(b,sign) {
  // Reeded stone fascia, iron trough and the little corner tablet.
  b.box('stone:#b89e8d',.99,0,-.18,7.62,.65,.26);
  for (let i=0;i<64;i++) b.box('stone:#dbc2ad',-2.76+i*.119,0,-.038,.106,.64,.06);
  b.box('stone:#e5cdb6',.99,.64,-.18,7.62,.055,.34);
  b.box('metal:#634631',.99,.695,-.16,7.62,.312,.27);
  b.box('wood:#463729',.99,1.007,-.16,7.62,.019,.24);
  for (const y of [.71,.85,.987]) b.box(iron,.99,y,-.022,7.62,.019,.027);
  for (let i=0;i<38;i++) {
    const x=-2.81+i*.2;
    for (const t of [-1,1]) {
      const p=[x+.09,.85+.113*t,-.006];
      b.quad('#947454',[x,.85,-.006],p,[x+.09,.85+.082*t,-.006],[x+.019,.85,-.006]);
      b.quad('#957151',p,[x+.18,.85,-.006],[x+.161,.85,-.006],[x+.09,.85+.082*t,-.006]);
    }
    for (let j=0;j<4;j++) foliage(b,Math.min(4.65,x+.05*j),1.028,-.182+.042*sin(j*4+i),4*i+j,.103+.032*cos(i*j));
    for (let j=0;j<1+i%4;j++) foliage(b,x+.046*sin(i+2*j),1.068-.062*j,-.073,i+j,.072);
  }
  b.box('stone:#fff6e3',-2.48,.085,-.026,.55,.49,.05);
  sign(-2.48,.36,-.0005,.50,.156,'کافه طره','','transparent','#332f2c');
  // Sloped, translucent margin of the soffit, with a curtain of pin lights.
  b.quad('glass:#eae5d1',[-4.07,2.5,-.029],[4.62,2.5,-.029],[4.62,2.9,-.73],[-4.07,2.9,-.73]);
  b.box('metal:#928576',.275,2.48,-.041,8.69,.035,.056);
  for (let i=0;i<=16;i++) {
    const x=-4.07+.543*i;
    b.rod('metal:#b4a694',[x,2.5,-.032],[x,2.92,-.73],.017,.017,4);
  }
  for (let i=0;i<24;i++) {
    const x=-2.72+i*.315;
    b.box('#6a5741',x,1.043,-.092,.005,1.51,.005);
    for (let j=0;j<8;j++) {
      const y=1.17+.188*j+.05*sin(i*3.8+j);
      b.lathe('glow:#f5bc68',x,-.092,y,[[0,0],[.011,.011],[0,.025]],4);
    }
  }
}

function lights(b) {
  for (const z of [-1.77,-2.49]) b.box(iron,0,2.87,z,9.3,.03,.021);
  for (const x of [-2.42,-.48,1.46,3.4]) {
    const z=-1.77;
    b.rod(iron,[x,2.3,z],[x,2.9,z],.007);
    b.lathe(iron,x,z,2.18,[[.19,0],[.19,.018],[.062,.117],[.034,.135],[.034,.196],[0,.196]],18);
    b.lathe('#d39a43',x,z,2.18,[[.188,0],[.059,.11],[0,.108]],18);
    b.ball('glow:#ffe0a2',x,2.182,z,.047,.061,.047,8);
  }
  for (let i=0;i<8;i++) {
    const x=-3.16+i*.985,z=i%2?-2.49:-1.77,y=2.29+.17*cos(i*4);
    for (const s of [-1,1]) b.rod('#635544',[x,2.88,z],[x+.106*s,y+.16,z],.004,.004,4);
    b.lathe(['#a1ae48','#b34743','#639358','#e3aa31'][i%4],x,z,y,[[0,0],[.082,0],[.11,.152],[.123,.152],[.123,.18],[0,.18]],10);
    foliage(b,x,y+.16,z,i,.178);
    for (let j=0;j<6;j++) {
      const vine=t=>[x+.12+.048*sin(i+t),y+.164-.094*t,z+.076*cos(t*.81)];
      b.rod('#53642c',vine(j),vine(j+1),.004,.004,4);
      foliage(b,...vine(j+1),i+j,.079);
    }
  }
}

function medallion(b,sign) {
  const x=-4.43, y=1.976;
  b.box('metal:#343b36',x,0,-.20,.74,2.9,.186);
  for (const h of [1.76,1.95,2.14,2.31]) b.box(iron,x,h,-.097,.74,.025,.023);
  for (let i=0;i<4;i++) b.box('stone:#cfab99',x-.2775+i*.185,0,-.087,.182,1.63,.085);
  b.box('stone:#dfc4af',x,1.63,-.079,.74,.031,.13);
  b.rod('metal:#977a52',[x,y,-.10],[x,y,-.025],.341,.341,64);
  b.rod('glow:#edbd6c',[x,y,-.026],[x,y,-.019],.332,.332,64);
  for (let i=0;i<34;i++) {
    const p=(a,r)=>[x+r*cos((i+a)*tau/34),y+r*sin((i+a)*tau/34),-.015];
    const ink='#362219';
    b.quad(ink,p(0,.204),p(.5,.183),p(1,.204),p(.5,.217));
    b.quad(ink,p(.45,.217),p(.61,.243),p(.4,.243),p(.33,.238));
    b.quad(ink,p(-.31,.27),p(0,.257),p(.31,.27),p(0,.282));
    b.quad(ink,p(-.09,.295),p(0,.291),p(.09,.295),p(0,.299));
  }
  sign(x-.014,y-.026,-.011,.299,.186,'طُرّه','','transparent','#372114');
  sign(x+.097,y+.073,-.011,.102,.056,'کافه','','transparent','#372114');
}

function lounge(b) {
  for (const x of [-1.52,1.59]) {
    b.box(oak,x,.72,-4.95,1.09,.058,.89);
    for (const s of [-1,1]) {
      for (const j of [-1,1]) b.box(oak,x+s*.44,0,-4.95+j*.364,.058,.72,.058);
      chair(b,x+s*.815,-4.95,false,-s*PI/2);
    }
    const z=-5.19;
    b.lathe('metal:#bf884d',x,z,.778,[[.108,0],[.11,.022],[.044,.056],[.024,.10],[.024,.26],[.043,.3]],12);
    b.lathe('fabric:#cfac72',x,z,1.04,[[.183,0],[.17,.188]],18);
    b.ball('glow:#ffcb83',x,1.074,z,.072);
  }
  b.box('wood:#be8956',-1.52,.779,-4.76,.66,.021,.34);
  for (const s of [-1,1]) {
    const x=-1.52+s*.195;
    b.lathe(s>0?'#ab2820':'#6d3119',x,-4.76,.806,[[.043,0],[.057,.172],[0,.172]],10);
    b.lathe('glass:#e4e6d6',x,-4.76,.8,[[0,0],[.047,0],[.061,.193],[.056,.193]],10);
    for (let j=0;j<10;j++) {
      const p=(t,h)=>[x+(.049+h*.074)*cos((j+t)*tau/10),.8+h,-4.76+(.049+h*.074)*sin((j+t)*tau/10)];
      b.quad('glass:#ccdbdf',p(0,.026),p(.5,.058),p(0,.093),p(-.5,.058));
    }
    b.box('glass:#ecf6df',x+.014,.961,-4.737,.039,.037,.036);
    foliage(b,x-.014,.987,-4.76,3,.046);
  }
  b.box('#21494a',-1.397,.78,-4.972,.116,.176,.016);
  b.box('#d0c8ab',-1.397,.818,-4.963,.079,.081,.002);
  b.lathe('#673513',-1.52,-4.76,.8,[[.037,0],[.037,.091],[.015,.107],[.015,.15]],12);
  b.rod('#627c35',[-1.52,.94,-4.76],[-1.49,1.097,-4.76],.005);
  foliage(b,-1.49,1.06,-4.76,1,.062);
  b.ball('#e8ac29',-1.49,1.098,-4.76,.024,.023,.022,6);
}

export function draw(b,sign) {
  b.box('tile:#87786b',0,-.16,-3.1,9.6,.16,6.2);
  b.floor('fabric:#82756a',0,-1.557,9.28,2.447,.002);
  b.box('plaster:#ded2be',0,2.9,-3.465,9.6,.23,5.47);
  b.box('plaster:#364942',0,0,-6.11,9.6,2.9,.18);
  b.box(cream,-4.72,0,-3.23,.16,2.9,5.94);
  b.box(cream,4.72,0,-3.425,.16,2.9,5.55);
  b.box('wood:#453129',4.6,0,-1.74,.08,2.895,2.18);
  for (const z of [-1.241,-2.241]) b.box('wood:#ead2b1',4.436,0,z,.245,2.154,.994);
  b.box('metal:#dad2c5',4.303,2.154,-1.74,.063,.052,2.06);
  for (let i=0;i<6;i++) b.box('#e4dfd3',4.56,0,-.058-i*.115,.044,2.49,.032);
  for (const h of [1.3,2.39]) b.box('#e4dfd3',4.55,h,-.35,.055,.039,.69);
  // Sliding glass wall on the room side; the first leaf is stacked back.
  b.box(iron,0,2.469,-2.82,9.28,.431,.091);
  b.box(iron,.9,.001,-2.82,7.48,.031,.087);
  for (let i=0;i<=7;i++) {
    const x=-2.82+1.062*i;
    b.box(iron,x,.02,-2.82,.037,2.45,.061);
    if (i<7) b.quad('glass:#afc2c2',[x,.03,-2.82],[x+1.062,.03,-2.82],[x+1.062,2.47,-2.82],[x,2.47,-2.82]);
    if (i%3===0) b.box(iron,x,1.09,-2.772,.086,.222,.059);
  }
  b.box(cream,-4.43,2.324,-.178,.74,.576,.318);
  b.box(cream,-4.43,2.9,-.375,.74,.23,.71);
  b.box('stone:#cdb59c',-3.44,.001,-.15,1.235,.012,.293);
  medallion(b,sign);
  bar(b);
  [-2.31,-1.4,-.54,.35,1.23,2.06,2.96,3.76].forEach((x,i)=>chair(b,x,-1.277+.026*sin(3*i),i===3||i===5));
  terrace(b,sign);
  lights(b);
  lounge(b);
}
