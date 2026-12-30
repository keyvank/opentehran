// Sana's own galleries: /facility/foodcourt/ (DSC02117 and DSC02119 show
// this bay; DSC02111 shows the repeating detail), /profile/bamahas/ (tile edge).
export const section = {
  title: 'Food court · slatted light well by Bamahas',
  fa: 'سقف چوبی و نورپردازی فودکورت کنار باماهاس',
  photos: [
    'https://sanashoppingcenter.com/wp-content/uploads/2023/11/DSC02117-1600x0-c-default.webp',
    'https://sanashoppingcenter.com/wp-content/uploads/2023/11/DSC02119-1600x0-c-default.webp',
    'https://sanashoppingcenter.com/wp-content/uploads/2023/11/DSC02111-1600x0-c-default.webp',
    'https://sanashoppingcenter.com/wp-content/uploads/2024/01/DSC02780-1024x0-c-default.webp'
  ],
  observed: 'Circular cut in the white soffit, parallel wood fins against black, ten bright bars in eight rows and small spots. The black level 2 sign hangs at the edge facing the café. Twin air grilles and a dome camera flank the green sandwich stall.',
  estimated: 'Light positions scaled from a rectified view of DSC02117. The 6.9 m diameter, fin count, suspension depth and ceiling height are estimates; the atrium edge, adjacent café and passage are cropped and screens simplified.',
  camera: [-2.64, 1.65, 5.48], target: [.14, 3.10, 0]
};

export function draw(b, sign) {
  const H = 3.55, R = 3.45, pitch = .115, plaster = 'plaster:#f6e8d8', dark = '#1b1716';
  const steel = 'metal:#b4a68f', milk = 'glow:#fff7e6', brass = 'metal:#bf893f';
  const box = (...args) => b.box(...args);
  const spot = (x, y, z) => {
    b.disc(steel,x,z,y-.009,.048,.048,.01,8);
    b.disc(milk,x,z,y-.012,.031,.031,.004,8);
  };
  // Four fans between the rectangular ceiling boundary and the circular cut.
  box('#180f0e',-.5,H+.21,-1.5,13,.13,16);
  const corners = [[6,6.5],[-7,6.5],[-7,-9.5],[6,-9.5]];
  for (let side=0; side<4; side++) {
    const [x,z] = corners[side], [u,v] = corners[(side+1)%4];
    const edge = t => [x+(u-x)*t,H,z+(v-z)*t];
    const lip = ([a,,c],y=H) => [R*a/Math.hypot(a,c),y,R*c/Math.hypot(a,c)];
    for (let i=0; i<36; i++) {
      const a=edge(i/36), c=edge((i+1)/36);
      b.quad(plaster,a,c,lip(c),lip(a));
      b.quad('#d0bfae',lip(a),lip(c),lip(c,H+.06),lip(a,H+.06));
      b.quad(dark,lip(a,H+.06),lip(c,H+.06),lip(c,H+.21),lip(a,H+.21));
    }
  }
  // Chord lengths, dark carrier rails and the lighter lower faces of the fins.
  for (const x of [-2.35,-.61,.61,2.35]) box(dark,x,H+.112,0,.045,.099,2*Math.sqrt(R*R-x*x)-.05);
  for (let i=-29; i<=29; i++) {
    const z=i*pitch, half=Math.sqrt(R*R-(Math.abs(z)+.02)**2)-.009;
    box('wood:#34190e',0,H+.063,z,2*half,.05,.037);
    box(['wood:#a6572a','wood:#b16536','wood:#9d4c22'][(i+30)%3],0,H+.054,z,2*half,.009,.038);
    // Warm pools grazing the underside of the timber at the atrium edge.
    for (const [j,key] of ['#ad6029','#cf7730','#e69946','#bd6a2c'].entries()) {
      const x=-2.85+j*.34+.001*i*i, end=Math.min(x+.34,half), start=Math.max(x,-half);
      if (end>start && Math.abs(i+3)<16-j) b.floor(key,(start+end)/2,z,end-start,.036,H+.052);
    }
  }
  for (const [row,offset] of [[28,0],[20,0],[14,1.46],[7,0],[-1,0],[-9,1.46],[-16,0],[-24,0]]) {
    const z=(row+.5)*pitch, w=offset || row===28 || row===-24 ? .97 : 1.94;
    for (const x of offset ? [-offset,offset] : [0]) {
      box('metal:#594635',x,H+.024,z,w+.036,.176,.074);
      box('glow:#ffddac',x,H+.016,z,w+.014,.013,.067);
      box(milk,x,H+.008,z,w,.012,.052);
    }
  }
  for (const [x,row] of [[-1.45,23],[-1.45,21],[-1.45,8],[-1.45,6],[-1.45,-4],[-1.45,-18],[1.45,7],[1.45,2],[1.45,-3],[1.45,-19]]) {
    const z=(row+.5)*pitch;
    b.disc(dark,x,z,H+.05,.045,.045,.16,10);
    spot(x,H+.05,z);
  }
  for (const x of [-4.25,-2,0,2.4,3.54]) for (const z of [-8,-5.7,-3.9,2.5,4.35,6])
    if (Math.hypot(x,z)>3.74) spot(x,H,z);
  for (const z of [-3.34,-2.5]) {
    box('#c0ab95',3.3,H-.014,z,1.03,.015,.83);
    box(plaster,3.3,H-.026,z,.998,.014,.8);
    box('#877566',3.3,H-.029,z,.78,.005,.54);
    for (let i=-10; i<=10; i++) box('#e4d0b9',3.3,H-.04,z+i*.025,.78,.012,.015);
  }
  for (const [x,z] of [[2.73,-3.47],[-1.75,3.6],[-3.4,-3.58]]) {
    b.disc(plaster,x,z,H-.025,.094,.094,.026);
    b.ball('metal:#26221e',x,H-.04,z,.064,.062,.064,8);
  }
  for (const [x,z] of [[-4,.6],[2.5,3.14],[.5,-4.6]]) b.disc('#cabdaf',x,z,H-.008,.112,.112,.009,20);

  // Hanging enamel wayfinder: two illuminated pictograms and a separate floor blade.
  const sz=-1.95;
  for (const x of [1.01,2.04]) box(steel,x,3.19,sz,.017,.43,.017);
  box(steel,1.65,2.76,sz,1.98,.46,.073);
  box('#191819',1.45,2.77,sz+.038,1.56,.44,.012);
  box('#151414',2.441,2.77,sz+.038,.38,.44,.012);
  sign(2.44,2.99,sz+.046,.31,.36,'','2','transparent','#ffffff');
  for (const [x,lift] of [[1.08,false],[1.81,true]]) {
    const z=sz+.049;
    b.rod(lift?'glow:#9461df':'glow:#3aaeed',[x,3.057,z],[x,3.057,z+.006],.106,.106,20);
    b.rod(milk,[x+.157,3.057,z],[x+.157,3.057,z+.006],.045,.045,12);
    const a=lift ? .018 : 0, c=lift ? 0 : .018;
    for (const s of [-1,1]) {
      b.rod(dark,[x+.157+a,3.057+c,z+.01],[x+.157-a+s*c,3.057-c+s*a,z+.01],.006);
      if (lift) {
        box(milk,x+s*.065,3.004,z+.008,.006,.107,.005);
        box(milk,x,3.054+s*.053,z+.008,.13,.006,.005);
      }
    }
    b.ball(milk,x,3.103,z+.009,.016,.016,.005,6);
    box(milk,x,3.032,z+.01,.041,.046,.006);
    box(milk,x,2.996,z+.01,.019,.042,.006);
    sign(x,2.865,z+.011,.49,.135,lift?'آسانسور':'سرویس بهداشتی',lift?'ELEVATOR':'WC','transparent','#ffffff');
  }

  // The green fascia, tiled ledge and two lines of bare bulbs beneath it.
  const green='wood:#006243', black='stone:#231f20', center=-1.47;
  box('wood:#9e4b25',5.88,0,center,.24,H,4.04);
  for (const z of [-3.52,.58]) box(black,4.96,0,z,2.08,H,.29);
  box(green,4.1,.014,center,.68,.982,3.79);
  for (const y of [.061,.927]) box('wood:#087755',3.749,y,center,.03,.021,3.68);
  for (const z of [center-1.84,center+1.84]) box(green,3.749,.06,z,.03,.89,.021);
  box('#49372a',4.09,.996,center,.81,.068,3.8);
  for (let i=0; i<55; i++) {
    const z=-3.37+i*.069;
    b.quad('#fff3db',[3.68,1,z],[3.68,1.066,z],[3.68,1.066,z+.065],[3.68,1,z+.065]);
    b.floor('#fff3db',4.086,z+.0325,.812,.065,1.066);
  }
  b.rod(brass,[3.751,.503,center],[3.734,.503,center],.326,.326,40);
  b.rod(green,[3.733,.503,center],[3.729,.503,center],.311,.311,40);
  box(brass,3.724,.288,center,.011,.197,.028);
  for (let i=-3; i<=3; i++) b.ball(brass,3.719,.545-.009*i*i,center+.063*i,.01,.139-.008*i*i,.077,7);
  box(green,4.13,2.348,center,.72,.707,3.8);
  for (const z of [-3.23,-1.48,.24]) box(dark,3.865,3.055,z,.034,H-3.055,.034);
  sign(3.762,2.7,center,2.19,.56,'باماهاس','','transparent','#fff1c8',-Math.PI/2);
  for (const x of [3.87,4.23]) for (let i=0; i<18; i++) {
    const z=-3.254+i*.21;
    b.disc(brass,x,z,2.313,.023,.023,.036,6);
    b.lathe('glow:#ffbd53',x,z,2.22,[[.002,0],[.03,.014],[.03,.064],[.019,.096]],6);
  }
  box(dark,5.66,0,-1.31,.2,1.84,1.02);
  box('#251c19',5.59,1.91,-1.31,.16,.66,1.17);
  box('glow:#eb9a63',5.504,1.945,-1.31,.016,.59,1.11);
  box('glow:#70333b',5.492,2.046,-1.31,.014,.12,1.11);
  box('wood:#652e18',5.5,1.712,-2.64,.52,.042,1.15);
  for (const z of [-2.96,-2.73,-2.54,-2.33]) b.disc('#f3cf8f',5.41,z,1.754,.068,.068,.18,8);
  box(dark,4.14,1.066,-.245,.485,.806,1.21);
  for (let j=0; j<5; j++) box('metal:#474043',3.89,1.084+j*.037,-.245,.02,.012,1.18);
  for (const y of [1.282,1.557,1.845]) box(steel,3.824,y,-.245,.23,.015,1.18);
  for (let i=0; i<12; i++) {
    const z=-.753+i*.092;
    b.disc(['#c7352b','#197443','#e68e28'][Math.floor(i/4)],3.81,z,1.572,.043,.043,.15,7);
    b.lathe('#3377a1',3.81,z,1.297,[[.04,0],[.04,.174],[.018,.202],[.018,.24]],6);
  }
  for (const z of [-.808,.318]) box(milk,3.737,1.295,z,.016,.56,.014);
  box('glass:#c3eafa',3.723,1.295,-.245,.008,.55,1.14);
  box(dark,4,1.066,-1.159,.27,.15,.31);
  box('#302929',4.03,1.181,-1.159,.08,.23,.377);

  // Context past the rim: café pendants, light stone desk, display wall and columns.
  box('brick:#d79447',5.81,0,3.61,.38,H,5.65);
  box('wood:#a65a25',4.97,3.06,3.61,2.06,H-3.06,5.73);
  box('wood:#9a552b',5.1,0,3.44,1.01,1.14,5.22);
  box('stone:#fbddb1',5.1,1.14,3.44,1.15,.095,5.25);
  for (const z of [1.32,1.96,2.63]) {
    box('wood:#502e21',5.57,1.55,z,.11,.62,.56);
    box('#edcc9d',5.504,1.59,z,.025,.54,.48);
    box('#654735',5.485,1.64,z,.015,.44,.402);
  }
  sign(3.93,3.298,3.48,2.35,.373,'کافه ویونا','','transparent','#ffe69c',-Math.PI/2);
  for (const z of [1.27,1.87,2.47,3.56,4.16,4.76]) {
    box(steel,4.41,2.25,z,.012,.81,.012);
    b.lathe(plaster,4.41,z,2.12,[[.184,0],[.214,.032],[.207,.085],[.137,.117],[.014,.13]],12);
    b.disc(milk,4.41,z,2.115,.186,.186,.01,12);
  }
  box(black,4.47,0,-6.58,1.1,H,5.84);
  box('wood:#69402c',-.96,0,-9.4,11.98,H,.2);
  for (let i=0; i<56; i++) box('wood:#925938',3.89,.02,-3.76-i*.1,.086,H-.02,.055);
  for (let i=0; i<3; i++) {
    const z=-4.85-i*1.93;
    box(dark,3.8,.56,z,.14,2.21,1.29);
    box(['glow:#dda15e','glow:#798ea6','glow:#a4829d'][i],3.72,.62,z,.03,2.09,1.18);
    for (let k=0; k<5; k++) box('#f5dbc0',3.699,.86+.094*k,z,.014,.043,.87-k*.076);
  }
  box(brass,2.11,.04,-6.71,1.25,.875,2.1);
  box('stone:#f4d49f',2.11,.107,-6.71,1.3,.86,2.16);
  box('glow:#ffe59c',2.11,.057,-6.71,1.27,.05,2.12);
  for (const z of [-3.38,3.83]) b.disc(plaster,-3.94,z,0,.423,.423,H,36);
  for (let i=0; i<6; i++) {
    const x=-6.06+1.39*i;
    box('metal:#493f3c',x,0,-9.25,1.39,3.18,.16);
    box(i===2 || i===3 ? 'metal:#989593' : '#283039',x,.13,-9.156,1.31,2.96,.041);
    box('#5a5650',x,.06,-9.112,1.32,.08,.102);
    box(steel,x,2.71,-9.13,1.32,.04,.05);
  }
  for (let i=0; i<23; i++) box('metal:#c7c3b9',-3.93+i*.115,2.775,-9.068,.042,.402,.066);
  box('glow:#ffead1',-2.67,2.664,-9.094,2.65,.025,.065);
  box('stone:#bc905e',-.5,-.129,-1.5,13,.126,16);
  for (let i=-6; i<7; i++) for (let j=-9; j<7; j++)
    b.floor(['stone:#d7b581','stone:#d8b27f','stone:#dab884'][Math.abs(7*i+j)%3],i-.5,j,.994,.994,0);
  for (const [x,z] of [[-.8,-3.8],[-.8,-1.46],[-.8,.8],[1,1.95],[-2.85,-.44]]) {
    b.disc('#a78560',x,z,.002,.654,.51,.002,16);
    b.disc(steel,x,z,.024,.052,.052,.703,10);
    box(steel,x,.006,z,.66,.025,.048);
    box(steel,x,.006,z,.048,.023,.66);
    box(dark,x,.723,z,1.32,.021,.748);
    box('#faf1e7',x,.744,z,1.32,.022,.748);
    for (const s of [-1,1]) for (const t of [-1,1]) {
      const a=x+t*.324, c=z+s*.545, key=x<-2?'#48443b':'#9da228';
      box(key,a,.428,c,.428,.038,.438);
      for (const p of [-1,1]) for (const q of [-1,1])
        b.rod(key,[a+p*.204,.003,c+q*.219],[a+p*.171,.44,c+q*.172],.015,.021,5);
      for (let i=-5; i<=5; i++) {
        const u=a+i*.038, v=c+s*.2;
        if (Math.abs(i)===5) box(key,u,.46,v,.028,.366,.029);
        else b.quad(key,[u-.014,.46,v],[u+.014,.46,v],[u+.014,.83,v+s*.035],[u-.014,.83,v+s*.035]);
      }
      box(key,a,.823,c+s*.2,.42,.043,.034);
    }
  }
}
