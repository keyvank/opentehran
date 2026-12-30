export const section = {
  title: 'TIK · mobile accessory display windows',
  fa: 'ویترین‌های لوازم جانبی موبایل تیک',
  photos: [
    'https://cdn.balad.ir/crowd-images/all/original/ei_1631708948093.jpg', // Balad poi_photo-411314
    'https://cdn.balad.ir/crowd-images/all/original/61b3b4b51fd8413a87c97df8dffd88a0-image_pickera806cbbf-00b1-4ea6-b36d-3cac1576b92d.jpg', // Balad poi_photo-1884013
  ],
  observed: 'Tirajeh’s ground-floor TIK island: four tiers of packets behind a tall dark frame, a lower glass return full of coloured cases, blue-white light boxes and silver TIK letters between phone brands. The June 2021 view shows a turquoise canopy print; the reverse view shows yellow.',
  estimated: 'The perimeter shop windows are partly screened by trees, so this study isolates the island glazing. Dimensions, cabinet backs and stock arrangements are estimated. The overhead group print and product graphics are reduced to coloured shapes.',
  camera: [-1.92, 1.66, 4.78], target: [-.14, 1.16, .36],
};

export function draw(b, sign) {
  const ink = 'metal:#1c1b24', trim = 'metal:#a7a4a0', silver = 'metal:#dddcd6';
  const glass = 'glass:#b3e1ef', tube = 'glow:#fff3ce', cold = 'glow:#cef7ff';
  const stock = ['#d35c5c','#363344','#9689bc','#efe3d5','#46a2ac','#dfaa4a','#a32f53','#6f88a3','#262635','#cfcfd0'];
  // Pale stone, with the single squares along the trading aisle.
  b.box('stone:#b9b1a7',0,-.085,0,9,.08,9);
  for (let i=-15;i<15;i++) for (let j=-15;j<15;j++) {
    const accent = (i===-9 || i===-13 || i===6) && (j+18)%3===0;
    b.floor(accent ? 'stone:#b6715c' : ['stone:#ece4dc','stone:#e6dfd7','stone:#e9e3dd'][Math.abs(3*i+j*i+j)%3],
      .3*i+.15,.3*j+.15,.298,.298,0);
  }
  b.floor('stone:#383336',3.3,0,.09,9,.002);
  b.floor('stone:#aca49e',0,0,3.27,3.29,.003);
  b.floor('stone:#887e75',0,0,3.2,3.21,.004);

  // Work in local frontage coordinates: across, height, distance out from centre.
  function face(nx,nz) {
    const p = (u,y,v) => [u*nz+v*nx,y,v*nz-u*nx];
    const box = (k,u,y,v,w,h,d) => b.box(k,...p(u,y,v),nx?d:w,h,nx?w:d);
    const panel = (k,u,y,v,w,h,lean=0) => b.quad(k,p(u-w/2,y,v),p(u+w/2,y,v),
      p(u+w/2+lean,y+h,v),p(u-w/2+lean,y+h,v));
    const stroke = (k,u,y,v,x,t,r) => b.rod(k,p(u,y,v),p(x,t,v),r,r,6);
    const ellipse = (k,u,y,v,w,h,slope=0) => {
      const q = (a,s) => p(u+w*Math.cos(a),y+s*h*Math.sin(a)+slope*Math.cos(a),v);
      for(let i=0;i<12;i++) b.quad(k,q(i*Math.PI/12,-1),q(i*Math.PI/12,1),
        q((i+1)*Math.PI/12,1),q((i+1)*Math.PI/12,-1));
    };
    // Applied serif letters stand off the black enamel band. Separate illuminated emblems.
    const text = (u,y,w,h,t) => sign(...p(u,y,1.334),w,h,'',t,'transparent','#f7fcff',Math.atan2(nx,nz));
    const fascia = () => {
      for (const x of [-.186,-.02,.089]) {
        box(silver,x,2.184,1.325,.044,.222,.026);
        for(const y of [2.184,2.39]) box(silver,x,y,1.325,.093,.017,.026);
      }
      box(silver,-.186,2.387,1.326,.166,.021,.028);
      for(const s of [-1,1]) {
        stroke(silver,.083,2.28,1.329,.219,2.294+.104*s,.018);
        box(silver,.217,2.286+.103*s,1.325,.068,.017,.026);
        ellipse(cold,-1.085+s*.026,2.313,1.318,.038,.061);
      }
      ellipse(ink,-1.015,2.332,1.32,.024,.027);
      ellipse(cold,-1.071,2.391,1.319,.02,.009,.015);
      ellipse('glow:#1356bd',-.611,2.296,1.319,.262,.083,.045);
      for(let i=-3;i<=3;i++) {
        const x = .472+i*.032, y = 2.394-.011*i*i;
        b.quad('glow:#ef302c',p(.472+i*.007,2.25,1.321),p(x-.014,y-.036,1.321),
          p(x,y,1.321),p(x+.014,y-.036,1.321));
      }
      if (nz===1) { text(-1.085,2.198,.319,.103,'APPLE'); text(.472,2.197,.285,.081,'HUAWEI'); }
      if (nz===1 || nx===-1) { text(-.611,2.296,.48,.125,'SAMSUNG'); text(.948,2.29,.58,.181,'SONY'); }
    };
    // Colour insert, hanger tab, camera cutout and small stock label under the clear sleeve.
    const packet = (x,y,z,w,i) => {
      const h=.173+(i%5)*.011;
      box(i%3 ? '#e4dfd9' : ink,x,y,z,w,h,.043);
      panel(stock[(7*i+Math.floor(i/4))%10],x,y+.009,z+.022,w*.85,h-.027);
      panel('#252634',x-w*.23,y+h-.058,z+.023,.025,.031);
      panel('#faf5e8',x+w*.15,y+.017,z+.024,w*.39,.014);
      panel(trim,x,y+h,z,.035,.017);
    };
    const counter = (u,v,w,seed) => {
      const front=v+.275;
      box(ink,u,.005,v,w-.026,.113,.52);
      box('#333038',u,.118,v,w,.566,.55);
      panel(seed===2?'#e7e5df':'glow:#95d8f6',u,.144,front+.002,w-.045,.51);
      // Product silhouettes in the back-lit kick plates, including the headphone arch.
      for (let i=-2;i<=2;i++) {
        const x=u+w*.174*i;
        if(i===-1) {
          for(let t=0;t<10;t++) {
            const a=t*Math.PI/10, c=a+Math.PI/10;
            stroke('#303845',x+.087*Math.cos(a),.412+.12*Math.sin(a),front+.009,
              x+.087*Math.cos(c),.412+.12*Math.sin(c),.009);
          }
          for(const s of [-1,1]) panel('#353948',x+s*.077,.322,front+.016,.041,.092);
        } else {
          panel('#293853',x-.025,.309,front+.006,.109,.212,.05);
          panel(i>0?'#2660ad':'#c3edf6',x-.025,.33,front+.008,.092,.18,.044);
        }
        panel('#527394',x,.242,front+.009,.107,.008);
      }
      box(silver,u,.684,v,w,.02,.55);
      for(const s of [-1,1]) {
        const edge=u+s*(w/2-.009);
        box(ink,edge,.704,front-.009,.018,.336,.018);
        box(trim,edge,1.021,v,.018,.019,.55);
        b.quad(glass,p(edge,.704,v-.275),p(edge,.704,front),p(edge,1.03,front),p(edge,1.03,v-.275));
      }
      panel(glass,u,.704,front,w,.324);
      box(ink,u,1.016,front-.008,w,.024,.017);
      box(cold,u,1.001,front-.042,w-.043,.012,.013);
      box(trim,u,1.016,v-.267,w,.024,.016);
      b.floor(glass,p(u,0,v)[0],p(u,0,v)[2],nx?.54:w,nx?w:.54,1.039);
      const n=Math.floor(w/.105);
      for(let r=0;r<3;r++) {
        const z=front-.084-r*.151, y=.704+r*.042;
        if(r) box('#d2c8bc',u,.705,z,w-.046,r*.042-.001,.138);
        for(let i=0;i<n;i++) packet(u+(i-(n-1)/2)*(w-.046)/n,y,z,.093,seed+7*r+i);
      }
    };
    return {fascia,counter,packet,panel};
  }
  const front=face(0,1), left=face(-1,0), right=face(1,0), rear=face(0,-1);
  front.counter(-.721,1.313,1.71,0);
  for(const s of [-1,1]) left.counter(s*.518,1.313,1.029,4+s);
  rear.counter(-.903,1.313,1.35,2);
  rear.counter(.903,1.313,1.35,9);
  right.counter(.106,1.313,1.852,8);

  // The full-height window is recessed behind the projecting low case.
  b.box('#cecbc2',.718,.006,.996,1.127,2.135,.338);
  b.box(ink,.718,.547,1.187,1.115,1.586,.039);
  b.box(ink,.718,.008,1.203,1.123,.102,.164);
  b.box('metal:#c3bfb7',.718,.11,1.209,1.118,.444,.157);
  for(let i=0;i<4;i++) {
    const y=.552+i*.378;
    b.box(ink,.718,y,1.252,1.12,.038,.144);
    b.box(tube,.718,y+.34,1.253,1.02,.012,.033);
    for(let j=0;j<10;j++) front.packet(.252+j*.1035,y+.039,1.247,.097,3*i+j+7);
  }
  for(const x of [.178,1.258]) b.box(ink,x,.549,1.292,.041,1.59,.06);
  front.panel(glass,.718,.59,1.319,1.043,1.522);
  for(const x of [.27,.84]) front.panel('glass:#f3f6fe',x,.643,1.321,.037,1.39,.17);
  b.box(tube,.718,2.082,1.297,1.108,.039,.084);
  for(const [x,z] of [[-1.116,1.062],[-1.116,-1.062],[1.116,-1.062],[.008,1.062]]) {
    b.box(trim,x,1.042,z,.272,1.099,.19);
    b.box(silver,x-.104,1.044,z+.096,.019,1.09,.006);
    b.box(ink,x,1.039,z,.279,.026,.197);
  }
  b.box('wood:#a34320',-.718,.008,-.65,.571,.898,.68);
  for(let i=0;i<5;i++) {
    b.box('wood:#613e31',-.17,.01+i*.2,-.835,.51,.199,.39);
    b.box('wood:#c98640',-.17,.03+i*.2,-.637,.457,.143,.017);
  }
  b.box(ink,0,2.14,0,2.63,.304,2.63);
  b.box(trim,0,2.125,0,2.626,.015,2.626);
  for(const f of [front,left,right,rear]) f.fascia();
  for(const s of [-1,1]) {
    b.box(tube,s*1.243,2.109,0,.041,.016,2.41);
    b.box(cold,0,2.11,s*1.208,2.342,.015,.029);
  }
  b.floor('#56c4d2',0,0,2.566,2.566,2.446);
  b.disc('#49353c',0,0,2.447,.99,1,.002,24);
  for(let i=0;i<6;i++) {
    const a=i*Math.PI/3+.21, x=Math.sin(a), z=Math.cos(a);
    b.disc(stock[i],x*.869,z*.869,2.45,.311,.279,.001,14);
    b.disc('#372d36',x*.596,z*.596,2.452,.309,.312,.001,16);
    b.disc('#ecc7ac',x*.707,z*.707,2.454,.227,.232,.001,16);
  }

  // Palm bed on the shop side of the island and the smaller potted tree at its end.
  b.box('stone:#bf8b55',2.45,.002,-.36,1.28,.27,2.52);
  b.box('stone:#635647',2.45,.272,-.36,1.32,.046,2.56);
  b.floor('#453931',2.45,-.36,1.21,2.43,.321);
  b.rod('wood:#674028',[2.48,.32,-.64],[2.48,4.93,-.64],.185,.146,12);
  for(let i=0;i<23;i++) for(let j=0;j<7;j++) {
    const a=(j+i*.5)*Math.PI*2/7, y=.33+i*.195;
    const q=(t,r,h)=>[2.48+r*Math.cos(a+t),y+h,-.64+r*Math.sin(a+t)];
    b.quad((i+j)%3?'wood:#8b553b':'wood:#73412d',q(0,.176,0),q(.44,.193,.18),q(0,.226,.301),q(-.44,.193,.18));
  }
  b.lathe('stone:#b3957e',2.22,1.286,0,[[.146,0],[.159,.061],[.236,.362],[.24,.46],[.218,.482]],16);
  b.disc('#503c2f',2.22,1.286,.448,.219,.219,.022);
  for(let j=0;j<6;j++) {
    const x=2.22+.34*Math.cos(4*j), z=1.286+.29*Math.sin(4*j), y=1.51+j*.121;
    b.rod('wood:#76543a',[2.22,.462,1.286],[x,y,z],.024,.008,5);
    for(let i=0;i<26;i++) {
      const a=i*2.4+j, r=.207+.056*Math.sin(7*i), h=y+.209*Math.cos(i*1.42);
      const u=x+r*Math.cos(a), v=z+r*Math.sin(a);
      b.rod('wood:#615037',[x,y,z],[u,h,v],.006,.002,3);
      for(const s of [-1,1]) {
        const k=a+.8*s, dx=.134*Math.cos(k), dz=.134*Math.sin(k);
        b.quad(['#284731','#486637','#668246'][(i+j)%3],[u,h,v],[u+dx*.6+dz*.23,h+.041,v+dz*.6-dx*.23],
          [u+dx,h-.033,v+dz],[u+dx*.6-dz*.23,h+.032,v+dz*.6+dx*.23]);
      }
    }
  }
}
