// Palladium's +3 plan (3-07) reads from inside the building; here we look in from the street.
export const section = {
  title: 'The curved terrace between Bookland and Libro Café',
  fa: 'تراس قوسی طبقهٔ سوم بین بوکلند و کافه لیبرو',
  photos: [
    'https://palladiummall.com/wp-content/uploads/2025/01/palladiummall_pic5.webp',
    'https://palladiummall.com/wp-content/uploads/2022/03/Palladiummall.jpg',
    'https://palladiummall.com/wp-content/uploads/2023/05/Palladiummall_image-aboutW.webp',
    'https://palladiummall.com/wp-content/uploads/2022/11/3-07.png'
  ],
  observed: 'Three silver ribbons follow the planted bow above pale blue, point-fixed glazing. Four square parasols, two polygonal ones and a furled canopy sit between the BOOKLAND windows and the recessed right-hand doors.',
  estimated: 'Radius and floor heights scaled from the glass bays and doors. The paving, furniture below the canopies, plant species and shop recesses are approximations. The flanking wings are cut short.',
  camera: [4.3, 6.8, 12.4], target: [-0.2, 0.38, 0.15]
};

export function draw(b, sign) {
  const { sin, cos, PI } = Math, R = 12.6, end = R*sin(.75);
  const steel = 'metal:#b4bdbe', dark = 'metal:#313737', stone = 'stone:#cf9e82';
  const front = (i,y,d=0) => {
    const a = (i-7)*1.5/14;
    return [(R+d)*sin(a), y, (R+d)*cos(a)-R*cos(.75)];
  };
  const rear = (i,y,d=0) => {
    const t = (i-8)/(i>8 ? 6 : 8), k = i>8 ? 2.75 : 1.6;
    return [1.6+t*(i>8 ? end-1.6 : end+1.6), y, -5.3+Math.abs(t)*(5.3-k)+k*t*t+d];
  };
  const mix = (a,c,t) => a.map((v,j) => v+(c[j]-v)*t);

  // Match the slab to the two different curvatures; the end bays taper to a point.
  for (let i=0; i<14; i++) {
    const a=front(i,0), c=front(i+1,0), u=rear(i,0), v=rear(i+1,0);
    if (!i) b.quad('stone:#766f65',a,c,mix(c,v,.5),v);
    else if (i===13) b.quad('stone:#766f65',c,u,mix(u,a,.5),a);
    else for (let j=0; j<8; j++) {
      const s=j/8, t=s+.125;
      b.quad((i+j)%3 ? 'stone:#857e74' : 'stone:#807970',mix(a,u,s),mix(c,v,s),mix(c,v,t),mix(a,u,t));
    }
  }

  // The glass is faceted, including the paired clamps either side of each joint.
  for (const curve of [front,rear]) for (let i=curve===front ? 0 : -4; i<14; i++) {
    const bow=curve===front, top=bow ? -.14 : 4.52, sill=bow ? -4.65 : 0;
    const opal=bow ? -1.68 : 3.28, transom=sill+2.42;
    const at = (u,y,d) => mix(curve(i,y,d),curve(i+1,y,d),u);
    const face = (key,y,h,d,u=0,v=1) => b.quad(key,at(u,y,d),at(v,y,d),at(v,y+h,d),at(u,y+h,d));
    const ledge = (key,y,a,c) => b.quad(key,at(0,y,a),at(1,y,a),at(1,y,c),at(0,y,c));
    function band(key,y,h,a,c) {
      face(key,y,h,a); face(key,y,h,c);
      ledge(key,y,a,c); ledge(key,y+h,a,c);
    }
    const entry = bow ? i===3 || i===4 : i===9 || i===10;
    face(entry ? '#192b2d' : ['#304447','#273737','#3e5253','#343f42'][(i+4)%4],sill,opal-sill,-.27);
    face('metal:#1b292e',sill,opal-sill,-.15,0,.048);
    face('#657575',transom,opal-transom,-.18);
    face(i%3 ? 'plaster:#bbe0df' : 'plaster:#cee3df',opal,top-opal,-.055);
    face('glass:#84b1ba',sill,top-sill,0);
    face('metal:#53676a',sill,top-sill,.007,0,.014);
    band(dark,sill,.064,-.28,.025);
    face(steel,transom,.023,.009);
    for (const h of [transom-.066,transom+.089,top-.24]) for (const u of [.057,.943]) {
      face(dark,h-.02,.055,.014,u-.019,u+.019);
      b.rod(steel,at(u,h,.015),at(u,h,.043),.026,.026,6);
    }
    if (entry) {
      face(steel,sill,2.4,.02,.965,1);
      band(steel,transom-.15,.15,-.08,.29);
      face(dark,transom-.105,.055,.3);
      const u=i%2 ? .93 : .07;
      b.rod(steel,at(u,sill+.78,.085),at(u,sill+1.43,.085),.019);
      for (const y of [.83,1.38]) b.rod(steel,at(u,sill+y,0),at(u,sill+y,.085),.015);
    }
    if (bow) {
      band(stone,top,.19,-.25,.085);
      face('glass:#96babb',.05,1.035,-.028,.002,.998);
      face(steel,.04,1.05,-.015,0,.018);
      band(steel,1.065,.038,-.06,.005);
      for (const h of [.115,.365,.615]) {
        band('metal:#8d9496',h,.118,-.012,.079);
        face('#e4e6df',h+.096,.018,.081);
        face('metal:#424b50',h,.023,.081);
      }
    } else {
      face('metal:#647675',top-.34,.17,.012,0,.082);
      band(i%3 ? stone : 'stone:#d2a88f',top,.83,-.44,.07);
      band(dark,top+.83,.057,-.47,.11);
      if (i<4) {
        face('glow:#ffe1a1',2.92,.045,-.1,.07,.94);
        if (i%2===0) {
          const [x,,z]=rear(i+1,0), [x0,,z0]=rear(i,0), [x1,,z1]=rear(i+2,0);
          sign(x,1.65,z+.08,2.63,1.01,'',['B    O','O    K','L    A','N    D'][(i+4)/2],
            'transparent','#f2f1e6',Math.atan2(z0-z1,x1-x0));
        }
      }
      if (i<0) {
        face('plaster:#c6dfdd',-1.68,1.68,-.08);
        face('#2c4041',-4.65,2.97,-.12);
        face('glass:#98babc',-4.65,4.65,0);
        face(steel,-4.65,4.65,.01,0,.015);
        band(dark,-4.65,.064,-.15,.025);
        if (i===-4) b.quad(dark,at(0,-4.65,.01),at(0,-4.65,-.28),at(0,5.35,-.28),at(0,5.35,.01));
      }
    }
  }
  for (let j=0; j<10; j++) b.box(j%3 ? stone : 'stone:#c49a85',end+.72,j-4.65,0,1.5,.998,2.5);
  b.box(dark,end+.72,5.35,0,1.56,.056,2.56);

  // A continuous trough at the rail, with a break at the café entrance on the inner return.
  const greens=['#475d32','#637a39','#758943','#8d9f51','#a4a74c'];
  for (const f of [front,rear]) for (let i=f===front ? 0 : 4; i<14; i++) {
    const near=f===front;
    if (!near && (i===9 || i===10 || i===13)) continue;
    const a=near ? -.1 : .11, c=near ? -.68 : .72;
    for (const d of [a,c]) b.quad(dark,f(i,0,d),f(i+1,0,d),f(i+1,.58,d),f(i,.58,d));
    b.quad('#423f31',f(i,.58,a),f(i+1,.58,a),f(i+1,.58,c),f(i,.58,c));
    if (!near) for (const j of [i,i+1]) if ([4,9,11,13].includes(j))
      b.quad(dark,f(j,0,a),f(j,0,c),f(j,.58,c),f(j,.58,a));
    for (let j=0; j<4; j++) {
      const n=4*i+j, [x,,z]=f(i+(j+.5)/4,0,(a+c)/2+.07*sin(n*16));
      const h=(near ? .32 : .51)+.12*sin(2*n)+(i===1 || i===12 ? .28 : 0);
      b.ball(greens[n%3],x,.56+h,z,.265,h+.05,.25,6);
      for (let l=0; l<16; l++) {
        const t=l*2.4+n, dx=sin(t), dz=cos(t), y=.66+h*(1+l/17);
        b.quad(greens[(l+n)%5],[x,y-.13,z],[x+.22*dx-.065*dz,y,z+.22*dz+.065*dx],
          [x+.32*dx,y+.125,z+.32*dz],[x+.22*dx+.065*dz,y,z+.22*dz-.065*dx]);
      }
    }
  }

  // Terrace furniture and ribbed canvas. The two rear shades have eight sides.
  function table(x,z,angle,sides) {
    const p=(u,y,v) => [x+u*cos(angle)+v*sin(angle),y,z+v*cos(angle)-u*sin(angle)];
    b.disc('#635e57',x,z,.002,.96,.78,.004,12);
    b.disc(dark,x,z,.01,.3,.3,.055,10);
    b.rod(dark,[x,.04,z],[x,.72,z],.05);
    b.box('stone:#aaa497',x,.715,z,.76,.045,.76);
    for (const s of [-1,1]) {
      const pt=(u,y,v) => p(s*(.7+u),y,v);
      for (const v of [-.21,.21]) for (const u of [-.19,.19])
        b.rod(dark,pt(u,.005,v),pt(u,.43,v),.018,.018,5);
      b.quad('fabric:#92836e',pt(-.2,.44,-.23),pt(.22,.44,-.23),pt(.22,.44,.23),pt(-.2,.44,.23));
      for (let k=0; k<5; k++) b.quad('wood:#544942',pt(.19,.42,k*.094-.23),pt(.26,.88,k*.094-.23),
        pt(.26,.88,k*.094-.15),pt(.19,.42,k*.094-.15));
      b.rod(dark,pt(.26,.88,-.24),pt(.26,.88,.24),.023);
    }
    if (!sides) return;
    const square=sides===4, r=square ? 1.62 : 1.38;
    b.rod('wood:#735742',p(0,.76,0),p(0,2.76,0),.035);
    b.disc(steel,x,z,2.04,.063,.063,.095,8);
    for (let j=0; j<sides; j++) {
      const rib=(i,d,y) => p(d*sin(2*PI*(i+.5)/sides),y,d*cos(2*PI*(i+.5)/sides));
      const canvas=square ? ['fabric:#ede3d4','fabric:#faf0dd'] : ['fabric:#b2bfc1','fabric:#cbd2cc'];
      b.quad(canvas[j%2],rib(j,r,2.19),rib(j+1,r,2.19),rib(j+1,.09,2.68),rib(j,.09,2.68));
      b.quad('fabric:#bcaf9c',rib(j,r,2.15),rib(j+1,r,2.15),rib(j+1,r,2.19),rib(j,r,2.19));
      b.rod('metal:#92836f',p(0,2.68,0),rib(j,r,2.184),.012,.012,5);
      b.rod(steel,p(0,2.1,0),rib(j,r*.49,2.44),.012,.012,5);
    }
    b.disc('metal:#968d7b',x,z,2.663,.095,.095,.043,8);
  }
  for (const t of [-.46,-.2,.06,.32]) table(10.4*sin(t),10.4*cos(t)-R*cos(.75),t,4);
  table(-1.6,-1.92,.13,8); table(1.3,-2.14,.28,8); table(5.52,-.43,.31,0);
  b.disc(dark,4.9,-1.41,.006,.22,.22,.05,10);
  b.rod(dark,[4.9,0,-1.41],[4.9,2.7,-1.41],.035);
  b.lathe('fabric:#cfbfab',4.9,-1.41,.63,[[.15,0],[.097,.53],[.18,1.43],[.06,2.04]],9);
}
