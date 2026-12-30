export const section = {
  title: 'Sana · the recessed stone portal', fa: 'سردر سنگی ورودی مرکز خرید سانا',
  photos: [
    // Balad: poi_photo-3360005 (stonework), poi_photo-869345 (night), poi_photo-281982 (reverse view).
    'https://cdn.balad.ir/crowd-images/all/original/4f6a4f7114684e77b62d26af51b1bca0-image_picker8b06f0ed-5904-4617-b8ef-af0e0037d2d0.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/c667349ce44641dd81a2947845f526f8-ei_16464961622304961073091450469672.jpg',
    'https://cdn.balad.ir/crowd-images/all/original/7mhzdHWaOIV3J2-a204578322d1433bb2050fb964d5824b.jpg',
    // Sana, visit gallery: DSC01981, entrance lobby.
    'https://sanashoppingcenter.com/wp-content/uploads/2024/01/DSC01981-1530x0-c-default.webp'
  ],
  observed: 'Round shafts beneath square caps, stepped stone lintel and a raised bilingual tablet with a split S. The deep soffit ends at four columns of glazing. The revolving door, silver pendants and curved gallery are visible from inside.',
  estimated: 'Scale from door height and masonry courses. The splay, column feet, door leaves and forecourt paving are approximate; cars and trees hide the threshold. Cut at the adjoining pilasters, with a shortened lobby behind the glass.',
  camera: [-4.5, 2.15, 21.4], target: [-.15, 9.6, 0]
};

export function draw(b, sign) {
  const stone = 'stone:#dccfba', light = 'stone:#eee2ce', sand = 'stone:#c8bba7', shade = 'stone:#958979';
  const joint = 'stone:#746b5f', steel = 'metal:#b4b5ac', frame = 'metal:#464747', glass = 'glass:#69889e';
  const lamp = 'glow:#ffedc0', sides = [-1, 1], pi = Math.PI;
  const face = (m,l,r,y,t,z) => b.quad(m,[l,y,z],[r,y,z],[r,t,z],[l,t,z]);

  // The darker paving continues under the canopy up to the revolving drum.
  b.box(joint,0,-.17,-.55,18,.15,18);
  for (let i=-10; i<10; i++) for (let j=-10; j<10; j++) {
    const m = j < -3 ? sand : j < 1 ? shade : [stone,sand,stone,'stone:#d2c6b6'][Math.abs(3*i+j)%4];
    b.floor(m,(i+.5)*.9,j*.9-.1,.891,.89,0);
  }
  b.box(stone,0,12,-1.49,9.46,5.2,3.8);
  b.box('stone:#a89880',0,11.97,-1.49,9.44,.03,3.79);
  for (const s of sides) {
    // Quoins step forward at the sides of the sunken central bay.
    b.box(joint,s*5.13,.01,-1.17,.78,17.19,4.4);
    for (let j=0; j<40; j++) b.box(j%5===1?sand:stone,s*5.13,j*.43,-1.11,.82,.416,4.51);
    b.box(stone,s*6.41,0,-1.19,1.74,17.2,4.4);
    b.box(light,s*5.98,0,1.13,.77,16.76,.28);
    for (const dx of [-.29,.29]) b.box(stone,s*(5.98+dx),.34,1.29,.066,16.32,.08);
    for (const [y,w,h,d] of [[0,1,.28,.52],[.28,.9,.13,.43],[16.4,.84,.09,.38],[16.49,.94,.33,.41],[16.82,1.04,.17,.55]])
      b.box(sand,s*5.98,y,1.12,w,h,d);
    for (const [y,h,d] of [[6.37,.1,.49],[6.47,.45,.6],[6.92,.1,.77],[7.02,.08,.84]])
      b.box(y===6.47?sand:light,s*6.41,y,1.16,1.75,h,d);
    b.lathe(stone,s*6.88,1.31,7.1,[[.37,0],[.37,.12],[.3,.24],[.278,8.04],[.32,8.12],[.36,8.18],[.39,8.32]],20);
    b.box(light,s*6.86,15.42,1.31,.87,.24,.83);
    b.box(sand,s*6.86,15.66,1.31,.92,.07,.87);
    b.box(light,s*6.86,15.73,1.09,.49,.95,.25);

    // Stone returns, with continuous bed joints along the splayed faces.
    b.box(shade,s*3.86,0,-3.22,1.74,12,.46);
    const p = (t,y) => [s*(3.25+t*1.48),y,-2.99+t*2.35];
    for (let j=0;j<28;j++) {
      const y=j*12/28, h=y+12/28;
      b.quad(j>24?joint:shade,p(0,y),p(1,y),p(1,h-.012),p(0,h-.012));
      b.quad(joint,p(0,h-.012),p(1,h-.012),p(1,h),p(0,h));
    }
    b.box(sand,3.13*s,0,-2.94,.27,12,.19);
    b.box(frame,3.93*s,2.67,-1.86,.11,.14,.4);
    b.box(frame,3.93*s,2.56,-1.7,.18,.38,.28);
    for (const y of [2.54,2.92]) b.disc(lamp,3.93*s,-1.7,y,.106,.106,.045,10);

    // Turned base, smooth tapered shaft, necking and overhanging abacus.
    const x=4.19*s;
    b.floor(joint,x,.44,1.56,1.65,.009);
    b.box(sand,x,0,.4,1.29,.19,1.29);
    b.box(light,x,.19,.4,1.21,.12,1.21);
    b.lathe(stone,x,.4,.31,[[.6,0],[.6,.06],[.55,.09],[.58,.15],[.55,.22],[.48,.24],[.46,.31],
      [.446,.4],[.435,3.5],[.415,10.81],[.442,10.83],[.442,10.9],[.414,10.92],[.421,11.06],
      [.48,11.1],[.51,11.18],[.565,11.25],[.6,11.29],[.6,11.34]],32);
    b.box(stone,x,11.65,.4,1.31,.22,1.31);
    b.box(shade,x,11.87,.4,1.35,.04,1.35);
    b.box(light,x,11.91,.4,1.43,.09,1.43);
  }
  // Concentric square hoods over the opening; narrow fillets pick out each arris.
  for (const [w,y,a,d,m] of [[9.32,13.61,.77,.13,stone],[9.36,13.64,.09,.28,light],
    [9.13,13.5,.06,.22,sand],[8.06,13.04,.12,.23,light],[7.81,12.9,.055,.16,shade]]) {
    b.box(m,0,y-a,.41+d/2,w,a,d);
    for (const s of sides) b.box(m,s*(w-a)/2,12,.41+d/2,a,y-a-12,d);
  }
  face(shade,-3.84,3.84,12.65,12.85,.414);
  face(sand,-4.7,4.7,14.07,14.45,.415);
  face(shade,-4.71,4.71,15.93,17.2,.416);
  b.box(light,0,14.4,.5,9.07,1.89,.18);
  face('stone:#baaea0',-4.48,4.48,15.84,16.25,.594);
  for (const [w,h,a,z,m] of [[9.12,1.95,.08,.635,stone],[8.9,1.74,.043,.615,sand]]) {
    for (const s of sides) {
      b.box(m,0,15.345+s*(h-a)/2-a/2,z,w,a,.12);
      b.box(m,s*(w-a)/2,15.345-h/2+a,z,a,h-a*2,.12);
    }
  }
  // Two opposed metal hooks and two folded silver insets leave an S-shaped void.
  const hook=[[.42,.91,.38,.85],[.1,1,.08,.88],[-.25,.97,-.23,.8],[-.57,.82,-.47,.65],
    [-.81,.59,-.61,.47],[-.96,.28,-.65,.27],[-1,-.03,-.6,.08],[-.94,-.34,-.53,-.08],[-.83,-.55,-.48,-.18]];
  const fold=[[-.24,.72,-.25,.79],[-.18,.59,-.11,.87],[.03,.44,.17,.84],[.39,.23,.44,.65],[.63,.02,.61,.41],[.76,-.21,.79,.04]];
  for (const s of sides) for (const band of [hook,fold]) {
    const point=(i,k,z)=>[-2.93+s*.62*band[i][k],15.35+s*.62*band[i][k+1],z];
    const z = band===hook ? .768 : .731;
    for (let i=1;i<band.length;i++) {
      b.quad(band===hook?'metal:#765046':'metal:#8e918a',point(i-1,0,z),point(i,0,z),point(i,2,z),point(i-1,2,z));
      for (const k of [0,2]) b.quad(frame,point(i-1,k,.59),point(i,k,.59),point(i,k,z),point(i-1,k,z));
    }
  }
  for (const [z,drop,c] of [[.602,-.043,'#968574'],[.701,0,'#463127']]) {
    sign(1.38,15.68+drop,z,5.28,.91,'مرکز خرید سانا','','transparent',c);
    sign(1.38,14.99+drop,z,5.28,.51,'','SANA SHOPPING CENTER','transparent',c);
  }
  // Projecting wings make the two deep notches in the crown.
  let level=17.2;
  for (const [h,z,m] of [[.17,.83,sand],[.1,.94,light],[.16,1.02,stone],[.07,1.16,light],[.12,1.08,shade],
    [.72,1.1,stone],[.065,1.16,sand],[.36,1.21,light],[.52,1.22,sand],[.08,1.33,stone],[.2,1.48,light],[.095,1.65,stone]]) {
    b.box(m,0,level,(z-3.4)/2,14.56,h,3.4+z);
    for (const s of sides) b.box(m,s*6,level,z+.37,2.56,h,.74);
    level+=h;
  }
  b.box('wood:#473429',0,level,-.6,11,.26,.18);
  for(let i=-26;i<=26;i++) b.box('wood:#604736',i*.205,level+.26,-.77,.077,.14,1.38);

  // Lobby seen through the transom: bow-fronted white fascia and hanging mirror balls.
  b.box('plaster:#373737',0,0,-9.6,10,12,.2);
  b.box('plaster:#ad9e88',0,11.95,-6.4,10,.21,6.34);
  for (const s of sides) {
    b.box('wood:#59412e',s*4.86,0,-6.24,.28,12,6.52);
    for(let i=0;i<19;i++) b.box('wood:#9e734a',s*4.7,3.28,-3.2-i*.31,.11,3.22,.065);
    b.box('plaster:#ae9275',s*3.79,0,-9.41,2.42,4.5,.15);
    b.box(lamp,s*2.63,0,-9.3,.05,4.19,.05);
  }
  for (let i=0;i<12;i++) {
    const arc=(k,y)=>[(k-6)*.8,y,-8.25+.023*(k-6)**2];
    for (const [y,t,m] of [[4.05,4.16,lamp],[4.16,4.57,shade],[4.57,5.75,'plaster:#ded2bf'],[5.75,5.82,steel],[5.82,6,'#465533']])
      b.quad(m,arc(i,y),arc(i+1,y),arc(i+1,t),arc(i,t));
  }
  for (const z of [-5.4,-7.3,-9.1]) b.box(lamp,0,11.88,z,8,.08,.115);
  for (let i=0;i<29;i++) {
    const a=2.4*i,r=.14+.075*Math.cos(3*a),x=2.24*Math.sqrt(i/29)*Math.cos(a),z=-5.85+1.58*Math.sin(a),y=5.1+.073*i+.51*Math.sin(2*a);
    b.rod(steel,[x,y,z],[x,11.96,z],.007,.007,4);
    b.ball('metal:#bfbbb2',x,y,z,r,r,r,8);
    face(lamp,x-r*.45,x+r*.23,y+r*.18,y+r*.38,z+r*.96);
  }
  face(glass,-3,3,2.84,12,-3);
  for (let i=-2;i<=2;i++) b.box(frame,i*1.49,2.84,-2.99,.081,9.16,.145);
  for (let i=0;i<=5;i++) b.box(frame,0,2.83+i*1.82,-2.99,6,.067,.15);
  // Fixed curved side screens flank the clear openings in the revolving drum.
  b.disc(joint,0,-3,.005,1.97,1.97,.027,48);
  b.disc(frame,0,-3,2.54,1.99,1.99,.31,48);
  b.disc(steel,0,-3,2.58,2,2,.225,48);
  b.disc(lamp,0,-3,2.525,1.84,1.84,.017,40);
  b.disc(steel,0,-3,.032,.066,.066,2.5,16);
  const rim=(a,y,r=1.93)=>[r*Math.cos(a),y,-3+r*Math.sin(a)];
  for (const s of sides) {
    face(glass,s*1.93,s*3,0,2.84,-3);
    for (const x of [1.93,2.96]) b.box(steel,s*x,0,-3,.075,2.84,.09);
    for (let i=-6;i<6;i++) {
      const a=i*.13+(s<0?pi:0), c=a+.13;
      for (const [y,t,m] of [[.03,.105,steel],[.105,2.48,glass],[2.48,2.54,steel]])
        b.quad(m,rim(a,y),rim(c,y),rim(c,t),rim(a,t));
      if (i===-6||i===5) b.rod(steel,rim(i<0?a:c,.04),rim(i<0?a:c,2.54),.038,.038,8);
    }
  }
  for (let i=0;i<4;i++) {
    const edge=(y,r=1.87)=>rim(.41+i*pi/2,y,r);
    b.quad('glass:#89a7b3',[0,.065,-3],edge(.065),edge(2.5),[0,2.5,-3]);
    b.rod(frame,edge(.04),edge(2.51),.031,.031,7);
    for (const y of [.08,1.05,2.48]) b.rod(steel,edge(y,.05),edge(y),.025,.025,7);
  }
}
