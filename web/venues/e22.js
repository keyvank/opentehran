export const venue = {
  name: 'Hayat Cafe', fa: 'کافه حیات',
  photos: [
    'https://www.google.com/maps/place/?q=place_id:ChIJKY6KnJwBjj8RpMvp5aAQIAQ',
    'https://lh3.googleusercontent.com/grass-cs/AL4_8Wh8ljWdlt9fSLDMshTPLadB56LqmKkedMFLZvKh_USG0G_aCLjOsZBJ3EOYvytoPi1LEgJDVdo7FtVlkLvmHjCb6GqcoYTKG7Vc6GwZVfGPWfbgTXWyfqHtAtRxG0HipES-ec8I-mROGcDs',
    'https://lh3.googleusercontent.com/grass-cs/AL4_8Whp_qfp6b027ItdjNEf2P4AihKt8wadEeAgAOmNsXViUpITz3AVU_fmExSak6es3aXse2rCZ805AHgFFV5h36y1H66anye4vwmqJAFo1Yq3v2m_TAs45SIWe-sPkKy8YaIMpJmr232ZrF_D',
    'https://lh3.googleusercontent.com/grass-cs/AL4_8WjImJINgSJyHjbkjjewVeOcEigN_ye259iNw8S5x7qkty3U5CU4SICpN5C0n8Sw7yJcLP3qj2HIP_iGNdbLvH6P1A_7QrSKTIi3G5B4C--yzGhGZycqcInkkOtIyYhY3tXaKOuKxyn5AYY'
  ],
  observed: 'Exact branch matched on Balad (2A3RyXMIGs5w4n, کافه حیات، خ ولیعصر، خ بزرگمهر، خ اسکو) and Google Maps place ChIJKY6KnJwBjj8RpMvp5aAQIAQ (same 35.70153,51.39905, phone 02166962874, Instagram hayatcafe_). Viewed courtyard photos g3,g4,g7,g8: small brick-paved open courtyard enclosed by an old two-storey red-brick building with curved brick overhangs/balconies, bricked-up doorway, round oculus window, brown wooden upper windows, recessed drinks kiosk with slatted wood cabinet, glass-door fridge with white header reading عمارت روبرو, cream wall poster, arched black-framed mirror, folded brown canopy reading You Are So Beautiful, curved brick corner turret with round wooden lattice window, white multi-pane glazed door, black double-lantern lamp posts and wall lanterns, white corrugated awning, raised brick planter bed with white flowers, large taupe patio umbrellas with LED strips along ribs, orange bentwood chairs and round pedestal tables, black lattice-back metal chairs with cream cushions, red/paisley and beige tablecloths, black arched napkin holders, steel ashtrays, potted ficus-like shrubs along rear wall.',
  estimated: 'Unobserved street frontage is a plain understated boundary wall with an open gateway; exact overall plot depth/width and upper-storey height are estimated from door and furniture scale. Seating count/positions, rear room beyond the glazed door and indoor green-wall corner glimpsed at night are compressed/approximate; food and drink close-ups omitted. Persian wall poster and small fridge subtext are suggested only as decorative marks.',
  width: 8.4, depth: 8.8,
  entry: 1.2,
  eye: [1.15, -0.3, 0.035],
  aim: [-0.9, -6.5],
  solids: [
    [0, -8.7, 4.2, 0.2], [-4.1, -4.4, 0.2, 4.4], [4.1, -4.4, 0.2, 4.4],
    [-1.98, 0.1, 2.22, 0.14], [3.18, 0.1, 1.02, 0.14],
    [-1.6, -8.35, 1.1, 0.45], [-3.55, -2.7, 0.55, 1.65],
    [-2.4, -2.5, 0.9, 0.9], [2.7, -3.2, 0.85, 0.85],
    [-1.9, -5.6, 1.1, 0.8], [0.8, -6.1, 1.05, 0.8],
    [2.75, -5.9, 0.9, 0.75], [1.75, -7.35, 0.8, 0.65],
    [-3.0, -6.6, 0.75, 0.6]
  ]
};
export function draw(b, sign) {
  const PI=Math.PI, cos=Math.cos, sin=Math.sin;
  const X=(x,z,a)=>x*cos(a)+z*sin(a);
  const Z=(x,z,a)=>-x*sin(a)+z*cos(a);
  const W=(x,y,z,a,cx,cz)=>[cx+X(x,z,a),y,cz+Z(x,z,a)];
  const rod=(k,a,c,r,n=7)=>b.rod(k,a,c,r,r,n);

  // ---------- courtyard floor: grey rectangular stone pavers ----------
  b.box('stone:#67696b',0,-0.18,-4.4,8.4,0.18,8.8);
  b.floor('stone:#838587',0,-4.4,8.4,8.8,0.002);
  for(let i=0;i<10;i++){
    const x=-3.78+i*0.84;
    b.box('#626466',x,0.002,-4.4,0.018,0.012,8.4);
    for(let j=0;j<11;j++){
      const z=-0.45-j*0.8;
      b.box('#626466',x+(j%2?0.42:0),0.002,z,0.82,0.012,0.016);
    }
  }

  // ---------- old two-storey brick building: rear facade (z=-8.8) ----------
  const RB='brick:#985744', RB2='brick:#8d4d3c', RB3='brick:#a86650';
  b.box(RB,-3.4,0,-8.66,1.6,5.8,0.3);
  b.box(RB,-1.6,2.37,-8.66,2.0,3.43,0.3);
  b.box(RB,1.8,0,-8.66,4.8,5.8,0.3);
  b.box('#241812',-1.6,0,-8.83,2.02,2.37,0.14);
  b.box(RB2,-3.05,0,-8.5,0.52,2.25,0.08);            // bricked-up doorway
  b.box('wood:#4c3425',-3.05,2.2,-8.47,0.58,0.12,0.12);
  b.box(RB3,2.55,0.0,-8.5,1.6,0.55,0.04);
  b.box('stone:#77736d',-4.05,0,-8.5,0.3,0.45,0.05);
  // curved brick overhang above the drinks kiosk
  for(let i=0;i<10;i++){
    const t=(i+0.5)/10, x=-2.9+t*2.6;
    const d=0.18+0.62*Math.sqrt(Math.max(0,1-Math.pow(2*t-1,2)));
    b.box(i%2?RB:RB2,x,2.38,-8.5+d/2,0.27,0.30,d);
  }
  b.box('#382a22',-1.6,2.35,-8.15,2.25,0.04,0.64);
  // upper curved balcony parapet
  for(let i=0;i<8;i++){
    const t=(i+0.5)/8, x=-3.35+t*2.6;
    const d=0.12+0.34*Math.sqrt(Math.max(0,1-Math.pow(2*t-1,2)));
    b.box(i%2?RB3:RB,x,4.25,-8.5+d/2,0.33,0.6,d);
  }
  b.box('#2a211c',-2.45,4.3,-8.48,1.35,1.65,0.06);
  b.box('wood:#5b3d2a',-3.1,4.35,-8.44,0.5,1.1,0.08);
  // round oculus window upstairs
  b.rod('brick:#b27b63',[1.05,4.05,-8.51],[1.05,4.05,-8.37],0.56,0.56,18);
  b.rod('glass:#586669',[1.05,4.05,-8.4],[1.05,4.05,-8.35],0.44,0.44,18);
  rod('metal:#2d2d2d',[0.72,4.05,-8.33],[1.38,4.05,-8.33],0.018);
  rod('metal:#2d2d2d',[1.05,3.72,-8.33],[1.05,4.38,-8.33],0.018);
  // old brown double window upstairs right
  b.box('wood:#5c3d29',2.75,3.35,-8.49,1.32,1.45,0.08);
  b.box('glass:#6c7a78',2.75,3.45,-8.44,1.12,1.2,0.04);
  b.box('wood:#5c3d29',2.75,4.05,-8.42,1.12,0.07,0.06);
  b.box('wood:#5c3d29',2.75,3.45,-8.42,0.07,1.2,0.06);
  b.box('wood:#5c3d29',2.2,3.37,-8.42,0.07,1.52,0.06);
  b.box('wood:#5c3d29',3.3,3.37,-8.42,0.07,1.52,0.06);
  // narrow old shutter upper left
  b.box('wood:#644430',-3.85,3.5,-8.48,0.35,1.3,0.07);
  b.box('glass:#55635f',-3.85,3.62,-8.43,0.23,1.05,0.03);
  // conduit pipe and small cable
  rod('metal:#b8b8b1',[-2.38,0.35,-8.47],[-2.38,2.8,-8.47],0.028);
  rod('metal:#9fa09b',[-2.38,2.8,-8.47],[-2.0,2.86,-8.47],0.026);
  rod('metal:#444440',[-4.0,4.85,-8.3],[0.6,4.45,-8.3],0.012);

  // ---------- recessed drinks kiosk ----------
  b.box('wood:#6d452a',-2.12,0,-8.28,0.45,2.05,0.42);      // slatted cabinet
  for(let i=0;i<7;i++) b.box('wood:#8a6040',-2.12,0.12+i*0.28,-8.06,0.44,0.035,0.03);
  b.box('wood:#52331f',-2.42,0.02,-8.06,0.06,2.02,0.08);
  b.box('wood:#52331f',-1.82,0.02,-8.06,0.06,2.02,0.08);
  for(let i=0;i<3;i++) b.box('wood:#7b5234',-2.13,0.55+i*0.48,-8.04,0.42,0.035,0.16);
  for(let i=0;i<4;i++) b.box(i%2?'#c0643e':'#e4d8bd',-2.28+i*0.1,0.92+i*0.48*0,-8.04,0.07,0.16,0.06);
  b.box('glow:#e7dcc4',-2.05,1.12,-8.14,0.25,0.06,0.05);
  // glass-door refrigerator with white header
  b.box('metal:#c3c7c6',-0.96,0,-8.28,0.76,2.02,0.58);
  b.box('#d9dddd',-0.96,2.02,-8.28,0.78,0.34,0.6);
  b.box('metal:#929797',-0.96,0.02,-7.98,0.74,0.14,0.04);
  b.box('metal:#222525',-1.21,0.16,-7.99,0.055,1.78,0.05);
  b.box('metal:#222525',-0.71,0.16,-7.99,0.055,1.78,0.05);
  b.box('metal:#222525',-0.96,1.94,-7.99,0.5,0.05,0.05);
  b.box('metal:#222525',-0.96,0.14,-7.99,0.5,0.05,0.05);
  b.box('glass:#bfe0e2',-0.96,0.2,-7.985,0.46,1.72,0.015);
  for(let i=0;i<4;i++) b.box('metal:#afb4b4',-0.96,0.46+i*0.4,-7.97,0.44,0.025,0.03);
  const cols=['#e6a33a','#3c9b4a','#b13b2e','#e7d8b2','#4b6e8e'];
  for(let r=0;r<4;r++) for(let c=0;c<5;c++)
    b.box(cols[(r*2+c)%5],-1.13+c*0.075,0.50+r*0.4,-7.95,0.05,0.17+((r+c)%2)*0.03,0.04);
  b.box('metal:#8c9292',-0.58,0.1,-8.4,0.1,1.9,0.78);
  b.box('brick:#9a5a46',-0.42,0.05,-8.46,0.34,0.48,0.08);
  // cream wall poster with orange woodcut block and simulated text lines
  b.box('#d9caae',0.02,1.48,-8.47,0.68,0.92,0.04);
  b.box('#e7dbc4',0.02,1.55,-8.445,0.58,0.74,0.02);
  b.box('#b7774d',0.19,1.72,-8.43,0.19,0.42,0.015);
  for(let i=0;i<4;i++) b.box('#8e7a62',-0.12,1.86-i*0.11,-8.43,0.28-0.03*(i%2),0.018,0.012);
  for(let i=0;i<2;i++) b.box('#8e7a62',0.10,1.41-i*0.11,-8.43,0.28,0.018,0.012);
  // black-framed arched mirror leaning on rear wall
  b.box('metal:#242322',0.92,0.98,-8.42,1.06,0.68,0.08);
  b.box('metal:#242322',0.92,0.96,-8.4,1.0,0.55,0.04);
  b.rod('metal:#242322',[0.92,1.62,-8.46],[0.92,1.62,-8.36],0.55,0.55,20);
  b.box('glass:#bec6c1',0.92,1.02,-8.37,0.92,0.55,0.025);
  b.rod('glass:#bec6c1',[0.92,1.58,-8.38],[0.92,1.58,-8.34],0.48,0.48,20);
  b.quad('#c7a58d',[0.56,1.08,-8.34],[0.88,1.08,-8.34],[1.28,1.58,-8.34],[1.02,1.64,-8.34]);
  b.quad('#e6d8c0',[1.02,1.64,-8.34],[1.28,1.58,-8.34],[1.34,2.02,-8.34],[1.06,1.96,-8.34]);
  b.quad('#8f5a45',[0.72,1.42,-8.34],[1.12,1.42,-8.34],[1.32,1.96,-8.34],[0.98,1.96,-8.34]);
  // folded brown canopy with cursive phrase beside the mirror
  b.rod('metal:#27231f',[1.55,0.05,-8.1],[1.55,2.15,-8.35],0.025);
  b.quad('fabric:#4b3b31',[1.28,0.72,-8.02],[1.98,0.92,-8.04],[1.92,2.08,-8.38],[1.48,2.14,-8.36]);
  b.quad('fabric:#5a473b',[1.34,0.82,-8.01],[1.92,0.98,-8.03],[1.86,1.78,-8.3],[1.46,1.84,-8.29]);
  sign(1.64,1.29,-8.005,0.78,0.34,'','You Are So Beautiful','transparent','#f7f0e4',0);
  sign(-0.96,2.19,-7.965,0.66,0.24,'عمارت روبرو','','#f2f0ea','#3c3c3c',0);

  // ---------- left perimeter brick wall, planter, white corrugated awning ----------
  b.box('brick:#8f5140',-4.08,0,-4.4,0.28,5.5,8.8);
  b.box('plaster:#b9ae9f',-3.92,0.2,-1.35,0.04,2.65,1.7);
  b.box('brick:#a86650',-3.91,0.15,-3.7,0.05,1.1,1.4);
  b.box('brick:#8f5140',-3.55,0,-2.7,0.5,0.55,3.2);
  b.box('#3c2d21',-3.55,0.55,-2.7,0.4,0.05,3.08);
  b.box('stone:#837f79',-3.55,0.60,-4.28,0.55,0.08,0.12);
  b.box('stone:#837f79',-3.55,0.60,-1.12,0.55,0.08,0.12);
  for(let i=0;i<7;i++){
    const z=-1.25-i*0.47;
    b.ball(i%2?'#456d3b':'#345a32',-3.52+(i%3)*0.07,0.78+(i%2)*0.08,z,0.22,0.2,0.26,8);
    if(i%2===0){
      b.ball('#568048',-3.38,0.82,z+0.12,0.16,0.14,0.16,7);
      for(let k=0;k<3;k++) b.ball('#eee9d9',-3.46+k*0.1,0.94+(k%2)*0.05,z-0.05+k*0.08,0.035,0.035,0.035,6);
    }
  }
  // white ribbed metal awning high on left wall
  b.quad('metal:#d4d4ce',[-3.92,3.95,-8.25],[-3.92,3.95,-5.55],[-3.05,3.55,-5.55],[-3.05,3.55,-8.25]);
  for(let i=0;i<10;i++) rod('metal:#efefe8',[-3.08,3.57,-5.7-i*0.28],[-3.08,3.57,-5.76-i*0.28],0.022);
  rod('metal:#6a6258',[-3.9,3.1,-5.75],[-3.08,3.55,-5.65],0.025);
  rod('metal:#6a6258',[-3.9,3.1,-8.2],[-3.08,3.55,-8.2],0.025);
  // wall lanterns on rear wall and left wall
  const lantern=(x,y,z,s=1)=>{
    b.box('metal:#262523',x,y-0.05,z,0.11*s,0.4*s,0.11*s);
    b.box('glow:#f1d59b',x,y+0.02,z,0.075*s,0.26*s,0.075*s);
    b.box('metal:#262523',x,y+0.29,z,0.16*s,0.06*s,0.16*s);
    b.box('metal:#262523',x,y-0.11,z,0.14*s,0.06*s,0.14*s);
  };
  lantern(0.62,2.55,-8.46,0.9); lantern(-3.83,2.25,-4.35,0.85);
  b.rod('metal:#262523',[0.62,2.55,-8.47],[0.62,2.75,-8.47],0.02);
  // double-lantern posts in the courtyard
  const lampPost=(x,z,h,ang)=>{
    b.box('metal:#232221',x,0,z,0.2,0.1,0.2);
    rod('metal:#232221',[x,0.05,z],[x,h,z],0.045);
    rod('metal:#232221',[x-0.34*cos(ang),h-0.18,z+0.34*sin(ang)],[x+0.34*cos(ang),h-0.18,z-0.34*sin(ang)],0.028);
    for(const s of [-1,1]){
      const lx=x+s*0.34*cos(ang), lz=z-s*0.34*sin(ang);
      rod('metal:#232221',[lx,h-0.18,lz],[lx,h-0.05,lz],0.022);
      b.box('metal:#262523',lx,h-0.45,lz,0.16,0.4,0.16);
      b.box('glow:#f0cf91',lx,h-0.38,lz,0.10,0.25,0.10);
      b.box('metal:#262523',lx,h-0.02,lz,0.19,0.06,0.19);
    }
  };
  lampPost(-2.85,-5.0,2.75,0.35);
  lampPost(2.9,-6.55,2.85,0.55);

  // ---------- right perimeter wall: glazed white door and curved brick turret ----------
  b.box('brick:#925340',4.08,0,-4.4,0.28,5.5,8.8);
  b.box('brick:#a9654f',4.05,0,-7.1,0.05,2.4,1.8);
  // white glazed door on right wall
  b.box('#e3e0d8',3.91,0,-4.35,0.08,2.16,1.06);
  b.box('glass:#40584a',3.86,0.08,-4.35,0.04,2.0,0.9);
  b.box('wood:#2f4035',3.83,0.08,-4.75,0.03,2.0,0.08);
  b.box('wood:#2f4035',3.83,0.08,-3.95,0.03,2.0,0.08);
  b.box('wood:#2f4035',3.83,0.96,-4.35,0.03,0.07,0.88);
  b.box('wood:#2f4035',3.83,1.55,-4.35,0.03,0.06,0.88);
  for(let i=0;i<4;i++) b.box('wood:#2f4035',3.82,1.02+i*0.27,-4.79,0.03,0.05,0.18);
  b.box('glass:#6f8a72',3.8,1.15,-4.35,0.015,1.2,0.5);
  b.box('stone:#928d84',3.82,0,-4.35,0.28,0.07,1.22);
  // curved brick turret/corner tower with stone base and round wooden lattice window
  b.box('brick:#965642',4.08,0,-6.55,0.35,3.6,1.2);
  b.disc('stone:#89857e',3.98,-6.55,0,0.44,0.86,0.55,16);
  b.disc('brick:#9d5b47',3.98,-6.55,0.55,0.42,0.82,3.05,16);
  b.disc('brick:#b06c53',3.94,-6.55,3.52,0.46,0.9,0.16,16);
  b.rod('wood:#4e3827',[3.56,1.95,-6.55],[3.63,1.95,-6.55],0.34,0.34,14);
  b.rod('glass:#273a31',[3.55,1.95,-6.55],[3.58,1.95,-6.55],0.27,0.27,14);
  for(let k=-2;k<=2;k++){
    const off=k*0.09, hw=Math.sqrt(Math.max(0,0.25*0.25-off*off));
    rod('wood:#5a402c',[3.53,1.95+off,-6.55-hw],[3.53,1.95+off,-6.55+hw],0.016);
    rod('wood:#5a402c',[3.53,1.95-hw,-6.55+off],[3.53,1.95+hw,-6.55+off],0.016);
  }

  // ---------- understated unobserved front boundary wall with open gateway ----------
  b.box('plaster:#b3a898',-1.98,0,0.05,4.45,2.55,0.24);
  b.box('brick:#8f6f5d',-1.98,0.0,0.05,4.45,0.3,0.25);
  b.box('stone:#8c887f',-1.98,2.55,0.05,4.55,0.08,0.32);
  b.box('plaster:#b3a898',3.18,0,0.05,2.05,2.55,0.24);
  b.box('brick:#8f6f5d',3.18,0.0,0.05,2.05,0.3,0.25);
  b.box('stone:#8c887f',3.18,2.55,0.05,2.15,0.08,0.32);
  b.box('brick:#9a604c',0.25,0,-0.02,0.22,2.65,0.34);
  b.box('brick:#9a604c',2.15,0,-0.02,0.22,2.65,0.34);
  b.box('stone:#8c887f',0.25,2.65,-0.02,0.3,0.08,0.4);
  b.box('stone:#8c887f',2.15,2.65,-0.02,0.3,0.08,0.4);

  // ---------- big taupe patio umbrellas with glowing LED strips ----------
  const umbrella=(cx,cz,r,apex,rim,col,col2)=>{
    rod('metal:#2d2925',[cx,0.08,cz],[cx,apex+0.08,cz],0.045);
    b.disc('metal:#272421',cx,cz,0,0.36,0.36,0.1,12);
    const n=8;
    for(let i=0;i<n;i++){
      const a1=i*2*PI/n, a2=(i+1)*2*PI/n;
      const inR=0.16, y0=apex-0.04;
      const A=[cx+inR*cos(a1),y0,cz+inR*sin(a1)], B=[cx+r*cos(a1),rim,cz+r*sin(a1)];
      const C=[cx+r*cos(a2),rim,cz+r*sin(a2)], D=[cx+inR*cos(a2),y0,cz+inR*sin(a2)];
      b.quad(i%2?col:col2,A,B,C,D);
      rod('metal:#3b342e',[cx+0.06*cos(a1),apex+0.02,cz+0.06*sin(a1)],[cx+r*cos(a1),rim+0.025,cz+r*sin(a1)],0.024);
      rod('glow:#ffedc4',[cx+0.35*cos(a1),apex-0.19,cz+0.35*sin(a1)],[cx+r*0.91*cos(a1),rim+0.07,cz+r*0.91*sin(a1)],0.014,0.014,5);
    }
    b.disc('metal:#2d2925',cx,cz,apex-0.05,0.17,0.17,0.12,12);
    b.rod('metal:#2d2925',[cx,apex+0.06,cz],[cx,apex+0.24,cz],0.035,0.02,7);
  };
  umbrella(-2.15,-2.55,1.82,2.98,2.38,'fabric:#584940','fabric:#5f5046');
  umbrella(2.45,-5.15,1.72,2.94,2.38,'fabric:#625850','fabric:#6a6058');
  umbrella(-2.55,-6.35,1.58,2.88,2.4,'fabric:#594a40','fabric:#615249');

  // ---------- furniture: tables, bentwood chairs, black lattice chairs, cushions ----------
  const tableCloth=(x,z,w,d,col)=>{
    for(const [lx,lz] of [[-w/2+0.06,-d/2+0.06],[w/2-0.06,-d/2+0.06],[-w/2+0.06,d/2-0.06],[w/2-0.06,d/2-0.06]])
      rod('wood:#4b3628',[x+lx,0,z+lz],[x+lx,0.71,z+lz],0.035);
    b.box('wood:#8f4d2d',x,0.69,z,w+0.04,0.06,d+0.04);
    b.box(col,x,0.72,z,w+0.16,0.045,d+0.16);
    b.box(col,x,0.58,z,w+0.02,0.14,d+0.02);
    b.box('metal:#2a2825',x,0.77,z,0.16,0.12,0.05);
    b.box('#ece5d6',x,0.79,z,0.12,0.13,0.035);
    b.disc('metal:#9a9890',x+0.24,z+0.12,0.765,0.085,0.085,0.025,10);
  };
  const blackChair=(cx,cz,a,cush=true)=>{
    const seat=[cx,0.44,cz];
    const pts=[[-0.21,-0.21],[0.21,-0.21],[0.21,0.21],[-0.21,0.21]];
    for(const [lx,lz] of pts){
      const wx=cx+X(lx*1.08,lz*1.08,a), wz=cz+Z(lx*1.08,lz*1.08,a);
      rod('metal:#272624',[wx,0,wz],[cx+X(lx,lz,a),0.44,cz+Z(lx,lz,a)],0.018);
    }
    const sp=pts.map(([lx,lz])=>W(lx,0.46,lz,a,cx,cz));
    b.quad('metal:#2b2a28',sp[0],sp[1],sp[2],sp[3]);
    if(cush) b.quad('fabric:#c4baa4',W(-0.18,0.49,-0.17,a,cx,cz),W(0.18,0.49,-0.17,a,cx,cz),W(0.18,0.49,0.18,a,cx,cz),W(-0.18,0.49,0.18,a,cx,cz));
    const bx=-0.22, tx=-0.26, zt=-0.26;
    rod('metal:#272624',W(-bx,0.44,0.0,a,cx,cz),W(-tx,0.9,zt,a,cx,cz),0.02);
    rod('metal:#272624',W(bx,0.44,0.0,a,cx,cz),W(tx,0.9,zt,a,cx,cz),0.02);
    rod('metal:#272624',W(-tx,0.9,zt,a,cx,cz),W(tx,0.9,zt,a,cx,cz),0.025);
    for(let i=0;i<3;i++){
      const y0=0.5+i*0.12, y1=y0+0.11;
      rod('metal:#272624',W(-0.2,y0,-0.02-i*0.02,a,cx,cz),W(0.2,y1,-0.12-i*0.02,a,cx,cz),0.013);
      rod('metal:#272624',W(0.2,y0,-0.02-i*0.02,a,cx,cz),W(-0.2,y1,-0.12-i*0.02,a,cx,cz),0.013);
    }
    if(cush){
      b.quad('fabric:#b9ae97',W(-0.2,0.55,-0.18,a,cx,cz),W(0.2,0.55,-0.18,a,cx,cz),W(0.2,0.86,-0.24,a,cx,cz),W(-0.2,0.86,-0.24,a,cx,cz));
      b.quad('fabric:#c8bda7',W(-0.2,0.86,-0.24,a,cx,cz),W(0.2,0.86,-0.24,a,cx,cz),W(0.24,0.47,-0.17,a,cx,cz),W(-0.24,0.47,-0.17,a,cx,cz));
    }
  };
  const orangeChair=(cx,cz,a)=>{
    b.disc('wood:#b45523',cx,cz,0.42,0.23,0.23,0.05,12);
    for(const [lx,lz] of [[-0.16,-0.16],[0.16,-0.16],[-0.16,0.16],[0.16,0.16]])
      rod('wood:#a64b1e',W(lx*1.2,0,lz*1.2,a,cx,cz),W(lx,0.43,lz,a,cx,cz),0.025);
    for(const s of [-1,1]){
      rod('wood:#b45523',W(s*0.16,0.44,-0.18,a,cx,cz),W(s*0.19,0.92,-0.25,a,cx,cz),0.025);
      rod('wood:#a64b1e',W(s*0.2,0.18,0.17,a,cx,cz),W(s*0.16,0.2,-0.17,a,cx,cz),0.018);
    }
    rod('wood:#b45523',W(-0.19,0.92,-0.25,a,cx,cz),W(0.19,0.92,-0.25,a,cx,cz),0.035);
    rod('wood:#b45523',W(-0.18,0.69,-0.19,a,cx,cz),W(0.18,0.69,-0.19,a,cx,cz),0.025);
    for(let i=0;i<5;i++){
      const lx=-0.13+i*0.065;
      rod('wood:#b45523',W(lx,0.46,-0.2,a,cx,cz),W(lx*1.08,0.9,-0.24,a,cx,cz),0.016);
    }
    rod('wood:#a64b1e',W(-0.16,0.2,0.0,a,cx,cz),W(0.16,0.2,0.0,a,cx,cz),0.02);
    rod('wood:#a64b1e',W(-0.16,0.24,-0.17,a,cx,cz),W(0.16,0.24,-0.17,a,cx,cz),0.018);
  };
  const greenChair=(cx,cz,a)=>{
    for(const [lx,lz] of [[-0.19,-0.19],[0.19,-0.19],[-0.19,0.19],[0.19,0.19]])
      rod('wood:#3d5c47',W(lx,0,lz,a,cx,cz),W(lx,0.45,lz,a,cx,cz),0.03);
    for(const s of [-1,1]) rod('wood:#3d5c47',W(s*0.19,0.45,-0.18,a,cx,cz),W(s*0.2,0.92,-0.23,a,cx,cz),0.028);
    rod('wood:#3d5c47',W(-0.2,0.92,-0.23,a,cx,cz),W(0.2,0.92,-0.23,a,cx,cz),0.035);
    b.quad('wood:#486b52',W(-0.2,0.44,0.18,a,cx,cz),W(0.2,0.44,0.18,a,cx,cz),W(0.2,0.44,-0.18,a,cx,cz),W(-0.2,0.44,-0.18,a,cx,cz));
    b.quad('wood:#486b52',W(-0.18,0.5,-0.2,a,cx,cz),W(0.18,0.5,-0.2,a,cx,cz),W(0.18,0.85,-0.23,a,cx,cz),W(-0.18,0.85,-0.23,a,cx,cz));
  };
  const placeChair=(fn,tx,tz,d,a,cush=true)=>{const x=tx-d*sin(a),z=tz-d*cos(a); fn===0?blackChair(x,z,a,cush):orangeChair(x,z,a);};

  // foreground round orange pedestal table on the left under umbrella
  const rtx=-2.4, rtz=-2.5;
  b.lathe('wood:#9d4a22',rtx,rtz,0,[[0.10,0],[0.18,0.05],[0.10,0.12],[0.07,0.4],[0.09,0.62],[0.24,0.69],[0.26,0.74],[0.3,0.78]],12);
  b.disc('wood:#b65a27',rtx,rtz,0.77,0.62,0.62,0.055,16);
  b.disc('fabric:#c26a43',rtx,rtz,0.825,0.59,0.59,0.018,16);
  for(let i=0;i<5;i++) b.box('fabric:#a24e34',rtx-0.45+i*0.22,0.66,rtz+0.52,0.2,0.17,0.02);
  b.disc('fabric:#d29a6e',rtx,rtz,0.842,0.2,0.2,0.006,12);
  b.box('metal:#2a2825',rtx+0.12,0.84,rtz-0.1,0.14,0.11,0.05);
  b.box('#ece5d6',rtx+0.12,0.86,rtz-0.1,0.11,0.12,0.03);
  b.disc('metal:#99978f',rtx-0.18,rtz+0.13,0.84,0.075,0.075,0.02,10);
  for(const a of [0.25,1.8,3.4,4.8]) orangeChair(rtx-1.02*sin(a),rtz-1.02*cos(a),a);

  // foreground right square table with coral red cloth and menu tent
  tableCloth(2.7,-3.2,0.98,0.98,'fabric:#b93c2c');
  sign(2.7,0.98,-3.2,0.32,0.42,'کافه حیات','','#3d4344','#eee8dc',0);
  for(const a of [0.4,1.9,3.5,4.9]) placeChair(0,2.7,-3.2,0.98,a,true);

  // mid-left long table with red patterned cloth
  tableCloth(-1.9,-5.6,1.35,0.78,'fabric:#b63a2e');
  blackChair(-2.55,-6.35,0.15,true); blackChair(-1.28,-6.35,-0.15,true);
  orangeChair(-2.42,-4.88,3.15); greenChair(-1.28,-4.86,3.0);

  // center-back table with red cloth and black lattice chairs
  tableCloth(0.8,-6.1,1.35,0.78,'fabric:#b33c30');
  for(const a of [0.12,-0.12,3.12,3.3]) placeChair(0,0.8,-6.1,0.92,a,true);

  // right-mid square table with muted mauve cloth
  tableCloth(2.75,-5.9,1.05,0.82,'fabric:#8f7478');
  blackChair(2.2,-6.62,0.18,true); blackChair(3.28,-6.6,-0.22,true);
  blackChair(2.26,-5.16,3.1,true); orangeChair(3.3,-5.15,2.95);

  // small back-right table with beige cloth near shrubs
  tableCloth(1.75,-7.35,0.92,0.7,'fabric:#b2a28e');
  orangeChair(1.22,-7.7,0.35); blackChair(2.34,-7.55,-0.5,true);
  orangeChair(1.78,-6.68,3.05);

  // left-back table by the brick wall
  tableCloth(-3.0,-6.6,0.85,0.72,'fabric:#9a7c72');
  orangeChair(-3.42,-7.1,0.4); blackChair(-2.46,-6.98,-0.4,true);

  // ---------- potted shrubs in black planters along rear/right walls ----------
  const potShrub=(x,z,h,r)=>{
    b.disc('metal:#292a28',x,z,0,0.26,0.26,0.42,10);
    b.disc('#3a2d23',x,z,0.42,0.23,0.23,0.02,10);
    rod('wood:#4a382a',[x,0.42,z],[x,h-0.15,z],0.035);
    const greens=['#355f35','#3f6c3b','#4a7a45','#2f5732'];
    for(let i=0;i<6;i++){
      const a=i*PI/3+0.4, rr=r*(0.32+0.15*(i%3));
      b.ball(greens[i%4],x+rr*cos(a),h-0.15+0.22*sin(i*1.7),z+rr*sin(a),r*0.62,r*0.5,r*0.62,8);
    }
    b.ball('#4e7f47',x,h+0.02,z,r*0.58,r*0.46,r*0.58,8);
  };
  potShrub(1.72,-8.0,1.85,0.66); potShrub(2.42,-8.08,1.72,0.58);
  potShrub(3.08,-8.0,1.9,0.68); potShrub(3.56,-7.65,1.62,0.56);
  potShrub(3.62,-3.4,1.55,0.52); potShrub(0.25,-7.92,1.5,0.48);

  // small tabletop plant near kiosk and bottle/cup cluster on a side console
  b.disc('metal:#3a3631',1.86,-8.05,0.86,0.13,0.13,0.03,8);
  b.ball('#436f3d',1.86,1.08,-8.05,0.2,0.24,0.2,8);
  // cozy details: standing menu/receipt stand near kiosk
  b.box('metal:#2a2724',-0.32,0.6,-8.08,0.05,0.84,0.05);
  b.box('#3e4445',-0.35,1.3,-8.12,0.32,0.44,0.04);
  b.box('#e9e1d2',-0.35,1.34,-8.09,0.26,0.34,0.015);
  for(let i=0;i<4;i++) b.box('#7d7569',-0.35,1.57-i*0.06,-8.075,0.2-(i%2)*0.04,0.012,0.01);
  // warm interior glow through the white glazed door
  b.box('glow:#d7b77a',3.79,0.15,-4.35,0.015,1.75,0.55);
}
