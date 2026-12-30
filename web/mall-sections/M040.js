export const section = {
  title: 'Opal skyline · illuminated helipad crown',
  fa: 'خط آسمان اپال، حلقهٔ نورانی هلی‌پد',
  photos: [
    'https://opalshoppingcenter.com/opal-storage/public/website/images/website-image-1782111686594.webp',
    'https://opalshoppingcenter.com/opal-storage/public/website/images/website-image-1777813573477.jpg',
    'https://upload.wikimedia.org/wikipedia/commons/3/31/Opal_Mall_outside.jpg',
    'https://www.alibaba.ir/mag/wp-content/uploads/2022/06/Opal-Shopping-Center-30.jpg',
    'https://www.alibaba.ir/mag/wp-content/uploads/2022/06/Opal-Shopping-Center-24.jpg'
  ],
  observed: 'Above the blue glass corner and rounded white return, flared ribs carry a circular deck. A continuous amber light follows its stepped underside. Lit spokes cross open concentric rails to a ring of point lights; two vertical pixel displays run up the tower.',
  estimated: 'View up from the upper setback. Deck diameter, rib and lamp spacing, display resolution and the depth of the glass wing are estimated. The photos show the soffit, not the landing surface; the top is left plain.',
  camera: [10, 1.65, 25.3], target: [-3.4, 17.6, 0]
};

export function draw(b) {
  const { PI, sin, cos } = Math, step = PI / 30;
  const shell = 'metal:#e4dfd4', shadow = 'metal:#817c78', edge = 'metal:#a7a5a0';
  const steel = 'metal:#555560', gold = 'glow:#ffbd54', lamp = 'glow:#fff2c9';
  const polar = (a, r, h) => [sin(a) * r, h, cos(a) * r];
  const ring = (k, ...profile) => b.lathe(k, 0, 0, 0, profile, 60);
  const orient = a => (x,y,z) => [x*cos(a)+z*sin(a), y, z*cos(a)-x*sin(a)];

  // The glazed corner projects past the curved, horizontally jointed cladding.
  b.box('metal:#122633', -21, 0, 5, 16.8, 19.35, 18);
  for (const side of [false, true]) {
    const pane = (key, a, y, w, h, d) => {
      const p = (s, v) => side ? [-12.6+d,v,14-s] : [-12.6-s,v,14+d];
      b.quad(key, p(a,y), p(a+w,y), p(a+w,y+h), p(a,y+h));
    };
    const blues = side ? ['#17394f','#1a415a','#244963'] : ['#204965','#28536e','#31617b'];
    const count = side ? 15 : 14;
    for (let i = 0; i < count; i++) {
      for (let j = 0; j < 4; j++) {
        const x = 1.2*i + .026, y = 4.8*j;
        pane('metal:#152e43', x, y+.04, 1.15, 1.09, .018);
        pane(blues[(i*i + j + (i%5))%3], x, y+1.18, 1.15, 3.56, .018);
        pane('glass:#477698', x, y+.04, 1.15, 4.7, .042);
      }
      pane('metal:#435564', i*1.2, 0, .027, 19.2, .06);
    }
    pane(edge, 0, 19.22, 1.2*count, .13, .06);
  }
  b.box(edge, -12.56, 0, 14.04, .09, 19.36, .09);
  const cx = -8.55, cz = -.6;
  b.disc(shadow, cx, cz, 0, 7.07, 7.07, 19.3, 32);
  b.disc(shell, cx, cz, 19.3, 7.14, 7.14, .16, 32);
  for (let i = 0; i < 32; i++) {
    const p = (s, y) => [cx+7.1*sin(s*PI/16), y, cz+7.1*cos(s*PI/16)];
    for (let j = 0; j < 32; j++) {
      const y = j*.603, h = j%8 === 7 ? .544 : .587;
      const tone = i < 6 && j > 26 ? 'metal:#cdc5b9' : 'metal:#e6e1d9';
      b.quad(tone, p(i,y), p(i+.98,y), p(i+.98,y+h), p(i,y+h));
    }
  }

  // Splayed head of the central shaft; each pair of deep fins brackets a cove.
  const tilt = PI/3;
  b.disc('stone:#b9aea3', 0, 0, 0, 4.35, 4.35, 20.38, 40);
  for (let i = 0; i < 4; i++) {
    const q = orient(tilt+i*PI/2);
    const strip = (key, x, w, y, r, top, out) => b.quad(key,
      q(x,y,r), q(x+w,y,r), q(x+w,top,out), q(x,top,out));
    strip('stone:#ded4c8', -2.2, 4.4, 0, 4.94, 16.5, 4.94);
    for (let j = 1; j < 28; j++)
      strip(edge, -2.2, 4.4, j*.586, 4.95, j*.586+.022, 4.95);
    strip('metal:#b4a79a', -2.52, 5.04, 16.5, 4.94, 20.35, 7.34);
    for (const k of [-1,1]) {
      const x = k*2.52;
      b.quad(shell, q(x,0,3.3), q(x,0,5.1), q(x,16.5,5.1), q(x,16.5,3.3));
      const u = k*2.2;
      b.quad(edge, q(u,0,4.94), q(u,0,5.1), q(u,16.5,5.1), q(u,16.5,4.94));
      for (const t of [x, x-.32*k]) {
        b.quad(shadow, q(t,16.5,3.3), q(t,16.5,5.1), q(t,20.35,8.08), q(t,20.35,3.3));
      }
      strip(shell, x, -.32*k, 0, 5.1, 16.5, 5.1);
      strip(shell, x, -.32*k, 16.5, 5.1, 20.35, 8.08);
      for (let j = 1; j < 28; j++)
        strip(edge, x, -.32*k, j*.586, 5.11, j*.586+.022, 5.11);
    }
  }

  // A static sample of the violet, blue and peach light pattern seen at night.
  const pixels = ['#4952da','#6974fd','#bc88e5','#f89f9c','#ffbe82','#ffdeb1'];
  function display(x, z, w, h, cols, rows, angle) {
    const q = orient(angle);
    const panel = (key, a, y, r, width, height) => b.quad(key,
      q(a,y,r), q(a+width,y,r), q(a+width,y+height,r), q(a,y+height,r));
    panel(steel, x-w/2-.08, 0, z, w+.16, h);
    for (const side of [-1,1]) {
      const a = x+side*(w/2+.12);
      panel(edge, a, 0, z+.04, -.12*side, h);
      b.quad(steel, q(a,0,z-.2), q(a,0,z+.04), q(a,h,z+.04), q(a,h,z-.2));
    }
    const dx = w/cols, dy = h/rows;
    for (let j = 0; j < rows; j++) {
      const y = j*dy;
      panel('#302735', x-w/2, y, z+.012, w, dy*.84);
      for (let i = 0; i < cols; i++) {
        const u = x-w/2 + i*dx, f = sin(y*1.12 + u*.72 + 1.3*sin(y*.48-u*.63));
        panel('glow:'+pixels[Math.floor(2.99*(1+f))], u+dx*.13, y+dy*.14, z+.027, dx*.74, dy*.57);
      }
    }
  }
  b.box(shadow, -10.56, 0, 5.3, 4.11, 19.3, 2.4);
  display(-10.56, 6.62, 3.82, 19.28, 17, 86, 0);
  display(0, 5.12, 3.54, 16.5, 16, 74, tilt);

  // Recessed soffit and the two steps of the illuminated outer fascia.
  ring('metal:#948779', [4.25,20.35], [6.9,20.35], [7,20.27]);
  ring('metal:#cfbda5', [7,20.27], [7.85,20.27], [8,20.35]);
  ring('metal:#f5d399', [8,20.35], [8.78,20.63], [8.92,20.79]);
  ring(gold, [8.92,20.79], [9.05,20.81], [9.11,20.99]);
  ring(lamp, [9.11,20.99], [9.16,21.04], [9.16,21.17]);
  ring(shadow, [9.16,21.17], [9.19,21.2], [9.19,21.33]);
  ring(shell, [9.19,21.33], [9.3,21.4], [9.3,22.07]);
  b.disc('concrete:#96928b', 0, 0, 22.07, 9.34, 9.34, .18, 60);
  for (let i = 0; i < 30; i++) {
    const a = 2*i*step;
    b.quad(shadow, polar(a,7,20.26), polar(a+.005,7,20.26),
      polar(a+.005,7.85,20.26), polar(a,7.85,20.26));
  }
  // Open perimeter lattice, with a bright tip at every third of a bay.
  for (let j = 0; j < 4; j++) {
    const r = 9.75+j*.47, y = 21.75+j*.165;
    ring(steel, [r-.035,y], [r+.035,y], [r+.035,y+.065], [r-.035,y+.065], [r-.035,y]);
  }
  for (let i = 0; i < 60; i++) {
    const a = step*i;
    if (i%3 === 0) {
      b.rod(edge, polar(a,9.24,21.54), polar(a,11.22,22.23), .145, .09, 6);
      b.rod(gold, polar(a,9.27,21.4), polar(a,11.19,22.14), .092, .068, 6);
    }
    const [x,,z] = polar(a,11.16,0);
    b.lathe(steel, x, z, 22.06, [[.11,0],[.085,.18]], 6);
    b.lathe(lamp, x, z, 21.89, [[.012,0],[.113,.09],[.113,.18]], 6);
  }
}
