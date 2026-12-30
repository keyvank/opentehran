// Exact branch: Soore Mehr bookstore, Meydan-e Enghelab, next to Cinema Bahman, No. 1023.
// Geometry reconstructed from the official branch photograph (single low-resolution frontal view).
export const venue = {
  name: 'Soore Mehr Bookstore', fa: 'کتاب‌فروشی سوره مهر',
  photos: [
    'https://sooremehr.ir/bookstores/', // official branches page: Tehran, Meydan Enghelab, beside Cinema Bahman, No. 1023
    'https://sooremehr.ir/wp-content/uploads/2025/05/IMG_0645-300x205.jpg', // official branch photo (studied as small.jpg)
  ],
  observed: 'Branch identity confirmed by the official Soore Mehr stores page: Tehran, Meydan-e Enghelab, next to Cinema Bahman, No. 1023, matching the roster pin 35.701154,51.392807. The photographed frontage is a glazed corner unit: recessed doorway and white notice at far left; angled display bay with salmon/orange plinth carrying white script and open-book line icons, teal steel frame, pink illuminated fascia, spherical wire/glass pendants and warm downlights. White stepped cubby display with three large lower book cubbies, three middle cubbies (pink, purple, blue covers), a square top niche and two floating shelf rows. Right face has a bright yellow plinth with flowing white script, full-height glass, a red hanging calligraphy banner, pink glow panel, grey concrete ceiling with track spotlights, dark grey floor, white grid wall shelving full of face-out books, and a children\'s corner with pastel-cushion wooden chairs, low round table, white rabbit chair, pink side table and scattered white toy blocks.',
  estimated: 'One 300x205 px frontal photo is the only verified image. Exact dimensions, bay angles, ceiling height, rear wall depth, shelving grid count, back-side aisle, cabinet interiors and small cover titles are inferred. Plinth and banner calligraphy lettering is simplified; some shelving/book covers and furniture are approximated in original geometry. Exterior upper storeys and neighbouring shops are omitted.',
  width: 9.4, depth: 6.2, entry: -3.7, eye: [-1.5, 5.2, 0.035], aim: [-0.1, -1.7],
  solids: [
    [0, -6.1, 4.7, 0.12], [-4.63, -3.1, 0.10, 3.1], [4.63, -3.1, 0.10, 3.1],
    [4.43, -3.1, 0.30, 3.0], [-1.98, -0.22, 1.02, 0.28], [1.85, -0.06, 2.85, 0.08],
    [1.45, -2.35, 0.56, 0.56], [2.55, -2.65, 0.38, 0.38], [3.10, -3.85, 0.48, 0.30],
    [0.45, -1.65, 0.24, 0.24], [0.55, -2.25, 0.24, 0.24], [1.0, -1.45, 0.24, 0.24],
    [1.85, -1.65, 0.24, 0.24], [2.35, -2.15, 0.24, 0.24], [-4.34, -0.55, 0.06, 0.55],
  ],
};

export function draw(b, sign) {
  const {sin, cos, PI} = Math;
  const teal = 'metal:#0f8b92', tealD = 'metal:#0b6e76', white = '#f5f4ef', cream = '#ece8dd',
    greyF = '#555a5d', wood = 'wood:#bd9063', dark = 'metal:#33363a', glass = 'glass:#a6d4d5',
    salmon = 'plaster:#e99a7d', yellow = 'plaster:#f6dc4d', concrete = 'concrete:#b7bab7';
  const box = (...a) => b.box(...a);
  const panel = (k, x0, x1, y0, y1, z) => b.quad(k, [x0,y0,z], [x1,y0,z], [x1,y1,z], [x0,y1,z]);
  const xpanel = (k, x, z0, z1, y0, y1) => b.quad(k, [x,z0,y0], [x,z1,y0], [x,z1,y1], [x,z0,y1]);

  // Angled left display bay: A(-3.05,-0.55) -> corner C(-1,0).
  const A = [-3.05, -0.55], ux = 0.9658, uz = 0.2591, nx = 0.2591, nz = -0.9658, L = 2.1225;
  const lp = (s, off, y=0) => [A[0] + ux*s + nx*off, y, A[1] + uz*s + nz*off];
  const lquad = (k, s0, s1, off, y0, y1) => b.quad(k, lp(s0,off,y0), lp(s1,off,y0), lp(s1,off,y1), lp(s0,off,y1));
  function lbox(k, s, off, y, w, h, d) {
    const s0=s-w/2, s1=s+w/2, o0=off-d/2, o1=off+d/2, p=lp;
    b.quad(k,p(s0,o0,y),p(s1,o0,y),p(s1,o0,y+h),p(s0,o0,y+h));
    b.quad(k,p(s1,o1,y),p(s0,o1,y),p(s0,o1,y+h),p(s1,o1,y+h));
    b.quad(k,p(s0,o1,y),p(s0,o0,y),p(s0,o0,y+h),p(s0,o1,y+h));
    b.quad(k,p(s1,o0,y),p(s1,o1,y),p(s1,o1,y+h),p(s1,o0,y+h));
    b.quad(k,p(s0,o0,y+h),p(s1,o0,y+h),p(s1,o1,y+h),p(s0,o1,y+h));
    b.quad(k,p(s0,o1,y),p(s1,o1,y),p(s1,o0,y),p(s0,o0,y));
  }

  // Floor, ceiling, shell.
  b.floor('concrete:#4e5357', 0, -3.1, 9.4, 6.2, 0);
  b.floor('fabric:#595e61', 1.55, -2.45, 2.9, 2.5, 0.006);
  box(concrete, 0, 3.28, -3.1, 9.4, 0.16, 6.2);
  box('plaster:#f1eee7', 0, 0, -6.13, 9.4, 3.3, 0.14);
  box('plaster:#e9e7df', -4.63, 0, -3.1, 0.14, 3.3, 6.2);
  box('plaster:#efede6', 4.63, 0, -3.1, 0.14, 3.3, 6.2);
  for (const z of [-1.3, -3.4, -5.2]) { // exposed ceiling conduits
    b.rod('metal:#7d8282', [-4.1, 3.24, z], [4.2, 3.24, z], 0.022);
    for (let i=0;i<4;i++) box('metal:#8a8f8e', -3.4+i*2.3, 3.18, z, 0.10, 0.10, 0.22);
  }
  box('metal:#707576', 0, 3.24, -0.04, 9.4, 0.06, 0.08);

  // Entry door recess (x=-4.7..-3.05 at z=-0.55), fixed sidelight with paper notice, open glass leaf.
  const dz = -0.55, metal = 'metal:#4b5054';
  box(metal, -4.68, 0, dz, 0.08, 3.24, 0.10);
  box(metal, -4.36, 0, dz, 0.07, 2.74, 0.10);
  box(metal, -3.08, 0, dz, 0.08, 3.24, 0.10);
  box(metal, -3.88, 2.70, dz, 1.56, 0.08, 0.10);
  box(metal, -3.88, 3.12, dz, 1.60, 0.12, 0.12);
  b.quad(glass, [-4.64,0.06,dz],[-4.40,0.06,dz],[-4.40,2.70,dz],[-4.64,2.70,dz]);
  b.quad(glass, [-3.88,2.76,dz],[-3.10,2.76,dz],[-3.10,3.10,dz],[-3.88,3.10,dz]);
  box('#f6f5ee', -4.53, 1.42, dz+0.075, 0.30, 0.42, 0.012);
  for (let i=0;i<5;i++) box('metal:#8b8d8a', -4.53, 1.72-i*0.055, dz+0.085, 0.22-(i%2)*0.04, 0.012, 0.006);
  b.quad(glass, [-4.34,0.02,dz],[-4.34,0.02,dz-1.04],[-4.34,2.62,dz-1.04],[-4.34,2.62,dz]);
  box(metal, -4.34, 0, dz-1.05, 0.045, 2.66, 0.055);
  box('metal:#9da2a3', -4.38, 1.00, dz-0.88, 0.04, 0.16, 0.04);
  box('metal:#8d9291', -3.7, 0, dz+0.02, 1.36, 0.015, 0.16); // threshold strip

  // Right plinth (yellow) and left display-bay plinth (salmon) with white graphics and script.
  box(yellow, 1.85, 0, -0.06, 5.7, 0.50, 0.12);
  panel('#f9e760', -0.98, 4.68, 0.08, 0.13, 0.012);
  panel('#efd039', -0.98, 4.68, 0.0, 0.045, 0.012);
  lquad(salmon, 0, L, 0.012, 0, 0.50);
  lquad('#f7c2a1', 0, L, 0.015, 0.30, 0.36);
  lquad('#dd8296', 0, L, 0.015, 0.0, 0.085);
  // open-book icons on salmon wrap
  for (const s0 of [0.34, 1.78]) {
    lquad('#fff5e8', s0-0.11, s0, 0.02, 0.16, 0.19);
    lquad('#fff5e8', s0, s0+0.11, 0.02, 0.19, 0.16);
    lquad('#fff5e8', s0-0.09, s0, 0.02, 0.20, 0.22);
    lquad('#fff5e8', s0, s0+0.09, 0.02, 0.22, 0.20);
  }
  // sparkle/star motifs on yellow wrap
  for (const [x,y,r] of [[0.25,0.27,0.045],[3.7,0.30,0.04],[4.25,0.23,0.032],[0.62,0.15,0.028]]) {
    b.quad('#fff9e7',[x-r,y,0.022],[x,y+r,0.022],[x+r,y,0.022],[x,y-r,0.022]);
    b.quad('#fff9e7',[x-r*.5,y,0.023],[x,y+r*.5,0.023],[x+r*.5,y,0.023],[x,y-r*.5,0.023]);
  }
  sign(-2.12, 0.255, -0.335, 1.45, 0.31, 'سوره مهر', '', 'transparent', '#fffaf0', -0.262);
  sign(0.95, 0.255, 0.026, 2.55, 0.34, 'سوره مهر', '', 'transparent', '#fffdf2', 0);

  // Glazed corner structure: teal frame on angled bay, slim seams on the right frontage.
  lquad(glass, 0.05, L-0.04, 0.025, 0.50, 3.10);
  b.quad(glass, [-0.97,0.50,0.015],[4.67,0.50,0.015],[4.67,3.10,0.015],[-0.97,3.10,0.015]);
  for (const x of [0.95, 2.72, 3.92]) b.rod('metal:#5d7672', [x,0.48,0.022], [x,3.10,0.022], 0.012);
  lbox(teal, L/2, 0.06, 3.10, L-0.06, 0.18, 0.12);
  lbox(teal, 0.055, 0.06, 0.48, 0.115, 2.78, 0.12);
  lbox(teal, L-0.055, 0.06, 0.0, 0.11, 3.28, 0.12);
  lbox(tealD, L/2, 0.11, 0.47, L-0.06, 0.045, 0.11);
  box('metal:#8b908f', 1.85, 3.08, -0.03, 5.7, 0.20, 0.065);
  // corner glass seam
  b.rod('metal:#50716e', [-1.0,0.48,0.012], [-1.0,3.10,0.012], 0.014);

  // Left bay shell, cubby shelving, shelved covers, pink lightbox and pendants.
  lquad('plaster:#f3f0ea', 0.07, L-0.07, 0.86, 0.0, 3.12);
  lbox(white, L/2, 0.96, 0.0, 0.08, 3.12, 0.16);
  lbox(teal, 0.13, 0.46, 0.0, 0.07, 3.12, 0.88);
  lbox(cream, 1.06, 0.61, 0.44, 1.84, 1.78, 0.05); // display back
  lbox(white, 1.06, 0.42, 0.0, 1.84, 0.48, 0.36);  // base cabinet behind plinth
  lbox(white, 1.06, 0.42, 0.48, 1.88, 0.06, 0.38); // bottom board
  lbox(white, 0.16, 0.42, 0.54, 0.06, 0.52, 0.38);
  lbox(white, 1.96, 0.42, 0.54, 0.06, 0.52, 0.38);
  for (const s of [0.75, 1.34]) lbox(white, s, 0.42, 0.54, 0.055, 0.50, 0.36);
  lbox(white, 1.06, 0.42, 1.05, 1.86, 0.055, 0.36);
  // middle tier
  lbox(white, 0.34, 0.42, 1.105, 0.055, 0.50, 0.34);
  lbox(white, 1.78, 0.42, 1.105, 0.055, 0.50, 0.34);
  for (const s of [0.86, 1.30]) lbox(white, s, 0.42, 1.105, 0.05, 0.48, 0.33);
  lbox(white, 1.06, 0.42, 1.58, 1.52, 0.06, 0.35);
  // top niche
  lbox(white, 0.70, 0.42, 1.64, 0.06, 0.58, 0.34);
  lbox(white, 1.42, 0.42, 1.64, 0.06, 0.58, 0.34);
  lbox(white, 1.06, 0.42, 2.20, 0.84, 0.06, 0.36);
  // face-out books: lower row
  const book = (k, s, y, w, h, off=0.295) => lquad(k, s-w/2, s+w/2, off, y, y+h);
  book('#1d2d43', 0.48, 0.57, 0.44, 0.42); book('#c5cfd6', 0.43, 0.73, 0.08, 0.14, 0.28); book('#9e2f2b', 0.60, 0.62, 0.07, 0.28, 0.27);
  book('#852a25', 1.04, 0.57, 0.44, 0.42); book('#d8a341', 1.04, 0.65, 0.28, 0.26, 0.285); book('#f0dfb8', 1.04, 0.71, 0.12, 0.14, 0.275);
  book('#b9d8e6', 1.66, 0.60, 0.24, 0.34); book('#7c3741', 1.78, 0.60, 0.15, 0.33, 0.30);
  // middle row
  book('#e09296', 0.59, 1.14, 0.34, 0.36); book('#f1c4b8', 0.56, 1.20, 0.12, 0.16, 0.275);
  book('#824b8f', 1.08, 1.13, 0.34, 0.38); book('#cda8d2', 1.08, 1.22, 0.16, 0.16, 0.275);
  book('#4d8db8', 1.55, 1.13, 0.35, 0.38); book('#b8dcec', 1.56, 1.20, 0.14, 0.18, 0.275);
  // top niche portrait and shoulder books
  book('#2c4059', 1.06, 1.69, 0.46, 0.46);
  book('#c9b699', 1.06, 1.80, 0.18, 0.22, 0.275); book('#3d2a25', 1.06, 1.90, 0.12, 0.10, 0.27);
  for (const [s,k,y] of [[0.49,'#f2d9dd',1.64],[0.62,'#86a9bd',1.64],[1.65,'#d9c58c',1.64],[1.78,'#f4f1e8',1.64]])
    book(k, s, y, 0.11, 0.32);
  // floating shelves above cubby
  for (const y of [2.40, 2.73]) lbox(white, 1.06, 0.56, y, 1.62, 0.035, 0.30);
  for (const [s,k,h] of [[0.42,'#e4b5a4',0.23],[0.72,'#fff4e2',0.24],[0.99,'#b43b32',0.25],[1.27,'#c8a24c',0.24],[1.57,'#e8e1cb',0.22]])
    book(k, s, 2.44, 0.22, h, 0.43);
  for (const [s,k,h] of [[0.48,'#f4e7d4',0.18],[0.78,'#d17c73',0.17],[1.12,'#889f9f',0.18],[1.45,'#d7b56a',0.17],[1.68,'#f7f1e1',0.18]])
    book(k, s, 2.77, 0.20, h, 0.43);
  // pink illuminated fascia in bay
  lquad('glow:#f6cfee', 0.24, 1.86, 0.84, 2.93, 3.17);
  lquad('#f9e4f4', 0.34, 1.74, 0.835, 3.02, 3.10);
  lbox(white, 1.05, 0.84, 2.91, 1.68, 0.035, 0.06);
  // warm downlight discs over display
  for (const s of [0.42, 0.95, 1.55, 1.88]) b.disc('glow:#ffe4b0', lp(s,0.38)[0], lp(s,0.38)[2], 3.23, 0.055, 0.055, 0.04, 10);
  // spherical pendants on cords
  for (const [s,off,y,r] of [[0.48,0.28,2.53,0.115],[1.08,0.26,2.42,0.095]]) {
    const p = lp(s,off);
    b.rod(dark, [p[0],3.27,p[2]], [p[0],y+r,p[2]], 0.007);
    b.ball(glass, p[0], y, p[2], r);
    b.ball('glow:#ffe9bf', p[0], y, p[2], r*0.55);
    b.disc(dark, p[0], p[2], y-0.012, r+0.004, r+0.004, 0.022, 14);
  }

  // Rear wall left poster wall, header and rainbow book shelf over low cabinet.
  panel('#2c3037', -2.53, -0.97, 1.20, 2.57, -6.045);
  panel('#354b60', -2.45, -1.05, 1.27, 2.50, -6.035);
  for (const [x0,x1,y0,y1,c] of [[-2.35,-2.0,1.55,1.62,'#d2dde2'],[-2.15,-1.72,1.80,1.86,'#9fb2be'],[-1.95,-1.42,2.12,2.18,'#dbe4e6'],[-2.30,-1.90,2.26,2.31,'#b8c8d1'],[-1.78,-1.32,1.42,1.48,'#8da1ae']])
    panel(c, x0, x1, y0, y1, -6.025);
  panel('#f4f2eb', -2.48, -0.96, 2.62, 2.94, -6.02);
  panel('#f0c84c', -2.36, -1.08, 2.63, 2.68, -6.012);
  sign(-1.72, 2.78, -5.99, 1.38, 0.25, 'انتشارات سوره مهر', '', 'transparent', '#24272c', 0);
  box(white, -1.72, 1.02, -5.94, 1.50, 0.055, 0.24);
  box(white, -1.72, 0.0, -5.96, 1.50, 1.02, 0.24);
  for (const x of [-2.10,-1.34]) panel('#e4e1d8', x-0.33, x+0.33, 0.12, 0.94, -5.835);
  const rowCols = ['#b73a32','#e9bf3a','#4d9b64','#3682a9','#7c4c96','#e6753f','#d85b82','#3f4d72','#caa84a'];
  rowCols.forEach((c,i)=>panel(c, -2.42+i*0.145, -2.30+i*0.145, 1.10, 1.44, -5.81));
  for (const x of [-2.55,-1.72,-0.89]) {
    b.rod(dark, [x,3.27,-5.5], [x,3.10,-5.5], 0.012);
    b.disc('glow:#ffdf9f', x, -5.5, 3.07, 0.05, 0.05, 0.03, 10);
  }

  // Rear white grid shelving (x=-0.35..4.45, 8 columns x 5 rows), books face-out, teal posts/fascia.
  box('#e8e4da', 2.05, 0.26, -6.09, 4.86, 2.69, 0.05);
  for (let i=0;i<=5;i++) box(white, 2.05, 0.26+i*0.53, -5.99, 4.86, 0.045, 0.34);
  for (let j=0;j<=8;j++) box(white, -0.36+j*0.60, 0.26, -5.99, 0.05, 2.68, 0.32);
  const pal = ['#b64038','#e2c04e','#4b8f86','#354d7c','#d888a0','#8e5b95','#d8753d','#e9e2cf','#4b8f5e','#2e555f','#c4a34d','#7b3f34','#a8c7d4','#f1e8d4'];
  for (let r=0;r<5;r++) for (let c=0;c<8;c++) {
    const xc = -0.06 + c*0.60, yc = 0.51 + r*0.53, k = pal[(c*3+r*5)%pal.length];
    if ((r+c)%3===0) {
      panel(k, xc-0.18, xc+0.04, yc, yc+0.39, -5.80);
      panel(pal[(c+r+2)%pal.length], xc+0.07, xc+0.23, yc, yc+0.35, -5.80);
      panel('#f6f2e7', xc-0.11, xc-0.02, yc+0.26, yc+0.31, -5.79);
    } else if ((r+c)%3===1) {
      panel(k, xc-0.21, xc+0.19, yc+0.02, yc+0.40, -5.80);
      panel('#efe7cf', xc-0.10, xc+0.08, yc+0.24, yc+0.31, -5.79);
    } else {
      panel(k, xc-0.16, xc+0.15, yc, yc+0.43, -5.80);
      panel(pal[(r*3+c+7)%pal.length], xc-0.22, xc-0.19, yc, yc+0.32, -5.80);
    }
  }
  for (const x of [-0.36, 1.02]) box(teal, x, 0.05, -5.78, 0.115, 3.18, 0.15);
  box(teal, 2.05, 3.03, -5.79, 4.92, 0.13, 0.18);
  box(teal, 2.05, 0.0, -5.83, 4.92, 0.18, 0.16);
  panel('glow:#f6d0ef', -0.18, 1.12, 2.99, 3.21, -5.77);
  panel('#f9e6f5', 0.02, 0.92, 3.04, 3.14, -5.765);
  // warm shelf-edge lights
  for (const x of [-0.1,0.9,2.0,3.1,4.1]) {
    b.rod(dark, [x,3.23,-5.55], [x,3.09,-5.55], 0.010);
    b.disc('glow:#ffe0a0', x, -5.55, 3.06, 0.045, 0.045, 0.03, 8);
  }

  // Right wall shelving facing the glass (x=4.35..4.6).
  for (let i=0;i<4;i++) box(white, 4.48, 0.78+i*0.58, -3.15, 0.32, 0.04, 3.0);
  for (let j=0;j<5;j++) box(white, 4.48, 0.55, -1.65-j*0.75, 0.32, 2.25, 0.05);
  for (let i=0;i<3;i++) for (let j=0;j<4;j++) {
    const c2 = pal[(i*4+j*3+2)%pal.length];
    xpanel(c2, 4.335, -1.62-j*0.75-0.23, -1.62-j*0.75+0.19, 0.88+i*0.58, 0.88+i*0.58+0.40);
  }
  box(teal, 4.36, 0.0, -3.15, 0.12, 0.22, 3.0);

  // Hanging red-orange calligraphy banner near the upper right frontage.
  box('fabric:#e35940', 1.65, 2.50, -1.0, 1.56, 0.58, 0.045);
  box('#f07a5c', 1.65, 2.56, -0.972, 1.50, 0.06, 0.012);
  for (const [x,y] of [[1.18,2.95],[1.52,2.60],[1.88,2.93],[2.16,2.62]]) b.ball('metal:#177f81', x, y, -0.96, 0.028);
  sign(1.65, 2.78, -0.96, 1.42, 0.44, 'کتابفروشی سوره مهر', '', 'transparent', '#fff8ea', 0);
  for (const x of [0.94, 2.36]) b.rod(dark, [x,3.27,-1.0], [x,3.07,-1.0], 0.007);

  // Ceiling track spotlights.
  const spots = [[-2.55,-1.35],[-1.55,-0.85],[-0.55,-1.05],[0.35,-0.75],[1.15,-1.75],[2.25,-0.65],[3.15,-1.25],[3.95,-2.05],[2.85,-3.65],[0.15,-3.95],[-2.85,-3.2]];
  for (const [x,z] of spots) {
    b.rod('metal:#777c7b', [x,3.24,z], [x,3.05,z], 0.013);
    b.ball(dark, x, 3.00, z, 0.068, 0.062, 0.068, 8);
    b.ball('glow:#ffdf9e', x+0.015, 2.955, z+0.015, 0.036, 0.028, 0.036, 8);
  }
  b.rod(dark, [-3.2,3.23,-0.95], [4.2,3.23,-0.95], 0.022);
  b.rod(dark, [-2.9,3.23,-3.55], [4.1,3.23,-3.55], 0.022);

  // Children's corner: low round table with books, five pastel-cushion wooden chairs.
  const tableX = 1.45, tableZ = -2.35;
  b.disc(white, tableX, tableZ, 0.44, 0.44, 0.44, 0.035, 18);
  b.rod(white, [tableX,0.03,tableZ], [tableX,0.44,tableZ], 0.045, 0.035);
  b.disc(white, tableX, tableZ, 0.0, 0.26, 0.26, 0.03, 14);
  box('#d86f86', tableX-0.18, 0.475, tableZ+0.06, 0.22, 0.025, 0.16);
  box('#67a9b1', tableX+0.12, 0.475, tableZ-0.1, 0.20, 0.03, 0.15);
  function chair(x, z, ang, cushion) {
    const dx = cos(ang), dz2 = sin(ang), px = -dz2, pz = dx;
    for (const a of [PI/4, 3*PI/4, 5*PI/4, 7*PI/4]) {
      const ca=cos(a), sa=sin(a);
      b.rod(wood, [x+ca*0.10,0.30,z+sa*0.10], [x+ca*0.17,0.0,z+sa*0.17], 0.018, 0.014, 6);
    }
    b.disc(wood, x, z, 0.27, 0.18, 0.18, 0.035, 12);
    b.disc('fabric:'+cushion, x, z, 0.30, 0.165, 0.165, 0.075, 12);
    for (const s of [-1,1]) {
      const bx = x + dx*0.135 + px*s*0.11, bz = z + dz2*0.135 + pz*s*0.11;
      b.rod(wood, [bx,0.28,bz], [bx,0.62,bz], 0.019, 0.017, 6);
      b.ball(wood, bx, 0.645, bz, 0.038, 0.045, 0.038, 8);
    }
    b.rod(wood, [x+dx*0.135-px*0.11,0.60,z+dz2*0.135-pz*0.11], [x+dx*0.135+px*0.11,0.60,z+dz2*0.135+pz*0.11], 0.023, 0.023, 6);
    b.ball('fabric:'+cushion, x+dx*0.135, 0.50, z+dz2*0.135, 0.07, 0.095, 0.05, 8);
  }
  chair(0.45, -1.65, 3.8, '#62c0c8');
  chair(0.55, -2.85, 1.55, '#7d8fd2');
  chair(1.02, -1.42, 4.45, '#f19ab2');
  chair(2.22, -1.70, 5.75, '#f3d675');
  chair(2.42, -2.92, 0.95, '#efe0a0');

  // White rabbit chair with long ears and wooden legs.
  const rx = 2.55, rz = -2.62;
  for (const [ox,oz] of [[-0.14,-0.14],[0.14,-0.14],[-0.14,0.14],[0.14,0.14]])
    b.rod(wood, [rx+ox,0.28,rz+oz], [rx+ox*1.2,0.0,rz+oz*1.2], 0.02, 0.016, 6);
  b.ball('fabric:#f2efe5', rx, 0.52, rz, 0.22, 0.27, 0.22, 12);
  b.ball('#f7f4eb', rx-0.03, 0.84, rz, 0.16, 0.15, 0.15, 12);
  for (const s of [-1,1]) {
    b.ball('#f7f4eb', rx-0.03, 1.08, rz+s*0.068, 0.048, 0.17, 0.036, 10);
    b.ball('#e9a6b4', rx-0.03, 1.08, rz+s*0.068+0.028, 0.024, 0.115, 0.018, 8);
    b.ball('#2c2d31', rx-0.03+s*0.055, 0.885, rz+0.135, 0.018, 0.022, 0.014, 6);
  }
  b.ball('#e7a4ae', rx-0.03, 0.82, rz+0.155, 0.025, 0.02, 0.018, 6);
  b.ball('#f7f4eb', rx+0.18, 0.44, rz-0.02, 0.085, 0.085, 0.075, 8);
  b.ball('#f2efe5', rx-0.13, 0.53, rz+0.16, 0.06, 0.08, 0.06, 8);

  // Pink side display stand in front of right shelving.
  box('metal:#e58ba1', 3.10, 0.62, -3.85, 0.82, 0.035, 0.44);
  for (const [ox,oz] of [[-0.34,-0.16],[0.34,-0.16],[-0.34,0.16],[0.34,0.16]])
    b.rod('metal:#d97c94', [3.10+ox,0.0,-3.85+oz], [3.10+ox,0.62,-3.85+oz], 0.016);
  box('#8b4f7e', 2.93, 0.655, -3.86, 0.20, 0.26, 0.04);
  box('#e8cb6a', 3.18, 0.655, -3.87, 0.18, 0.23, 0.04);

  // Scattered white play blocks and small toys on the grey floor.
  const blocks = [[0.55,0.0,-1.05,0.09],[0.68,0.0,-1.14,0.07],[0.86,0.0,-1.08,0.10],[0.99,0.0,-1.18,0.06],
    [0.74,0.09,-1.08,0.065],[1.10,0.0,-1.04,0.08],[0.62,0.0,-0.94,0.055],[1.22,0.0,-1.24,0.07],[0.92,0.0,-0.96,0.05]];
  for (const [x,y,z,s] of blocks) box(x+y>1.4?'#d9d8cf':'#f3f2ec', x, y, z, s, s, s);
  b.ball('fabric:#7fb7a5', 0.82, 0.09, -1.28, 0.075, 0.075, 0.075, 8);
  b.ball('fabric:#e58a74', 0.70, 0.07, -1.34, 0.06, 0.06, 0.06, 8);
}
