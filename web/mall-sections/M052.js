// Ekbatan: FlyToday, /blog/megamall-tehran/ (cover and metro approach);
// Kojaro attraction 8951, 2020-9-4a435359 (side view across the parking booths).
// Balad poi_photo-3763653 shows the adjoining elevation, not this portico.
export const section = {
  title: 'Mega Mall · Four forked columns at the entrance',
  fa: 'ورودی مگامال اکباتان با چهار ستون دوشاخه',
  photos: [
    'https://www.flytoday.ir/blog/wp-content/uploads/2024/08/مگامال.webp',
    'https://www.flytoday.ir/blog/wp-content/uploads/2024/08/راه_ها-و-روش_های-دسترسی-به-مگامال.jpg',
    'https://api2.kojaro.com/media/2020-9-4a435359-78a3-48a7-9da4-3f4d4915635d-67c46106c1067c5ba766d0bd?w=1080&q=75'
  ],
  observed: 'Four white shafts on dark feet split fore and aft beneath a deep, bevelled canopy. Exposed trusses, a cream gridded sign wall below dark glazing, three pale door surrounds, silver wings with horizontal light slots, broad steps and solar lamps.',
  estimated: 'Scaled from the doorways. Canopy depth, steel joints, glazing divisions, lettering proportions, planting and stair details are approximate. The adjacent louvred block is cropped; poster art is omitted.',
  camera: [-15.3, 2.3, 35.9], target: [0, 14.2, 0]
};

export function draw(b, sign) {
  const white = 'metal:#edece7', silver = 'metal:#c7c9c8', steel = 'metal:#90999e';
  const dark = 'metal:#303437', granite = 'stone:#39393a', trim = 'metal:#aaa8a1';
  const lamp = 'glow:#fff1cd', glass = 'glass:#7e9aa1', bronze = 'metal:#c07c52';
  const box = (...args) => b.box(...args);
  const tube = (a, c, r, k = white, n = 8) => b.rod(k, a, c, r, r, n);

  // The door landing is the datum. The outer pavement is six risers lower.
  box('concrete:#797777', -1.5, -1.15, 2.95, 40, .22, 21.1);
  box('stone:#b0aaa0', -1.5, -.93, -.65, 40, .92, 13.7);
  for (let i = 0; i < 6; i++) {
    const z = 6.375 + .35 * i, h = -.155 * i;
    box('stone:#bbb6ac', -1.5, -.929, z, 40, .914 - .155 * i, .35);
    box('stone:#e4ded0', -1.5, h - .038, z, 40, .038, .38);
    box(granite, -1.5, h - .077, z + .178, 40, .028, .009);
  }
  for (let i = -21; i <= 18; i++) for (let j = -7; j < 6; j++) {
    const shade = Math.abs(i + 1) < 11 && j < 4;
    b.floor(shade ? 'stone:#958f89' : 'stone:#d2ccbf', i, j + .5, .99, .99, 0);
  }
  for (const x of [-12, 12]) {
    for (const t of [0, .5, 1]) tube([x, -.93*t, 6.05+2.35*t], [x, .93-.93*t, 6.05+2.35*t], .035, steel);
    for (const y of [.5, .93]) tube([x, y, 6.05], [x, y-.93, 8.4], .036, silver);
  }

  // Flanking silver rainscreen, recessed lighting lines and the cut edge of the orange wing.
  for (const s of [-1, 1]) {
    const x = s * 11.7;
    box('stone:#a19c92', x, 0, -5.68, 7.8, 4.2, 3.42);
    box(granite, x, 0, -3.92, 7.8, .91, .21);
    box(trim, x, 4.2, -5.55, 7.8, 21.5, 3.7);
    for (let j = 0; j < 5; j++) {
      const y = 4.2 + j * 4.3;
      for (let i = 0; i < 6; i++) for (let r = 0; r < 2; r++)
        box(i%3 === 1 ? 'metal:#d3d4d1' : silver, x + (i-2.5)*1.3, y+r*2.09, -3.57, 1.28, 2.07, .29);
      box(steel, x, y+4.15, -3.49, 7.8, .07, .52);
      box('glow:#e9caf2', x, y+4.23, -3.42, 7.8, .053, .08);
    }
  }
  box('stone:#928a80', -18.3, 0, -4.81, 5.4, 4.2, 5.1);
  box(granite, -18.3, 0, -2.25, 5.4, .94, .16);
  box(dark, -18.3, 4.2, -4.75, 5.4, 21.6, 5.2);
  for (let j = 0; j < 36; j++) box(steel, -19.1, 6.28+j*.4, -1.93, 3.8, .134, .52);
  for (const y of [4.2, 20.7, 24.7]) box(bronze, -18.3, y, -1.81, 5.4, 1.72, .8);
  box(bronze, -16.39, 4.21, -1.87, 1.58, 22.19, 1);

  // Behind the forks: the dark upper lights and the 5 x 4 inset panel matrix.
  box('metal:#252427', 0, 4.2, -5.97, 15.6, 21.5, 2.8);
  for (let i = -2; i <= 2; i++) {
    const x = i * 3.12;
    for (let j = 0; j < 4; j++) {
      const y = 4.2 + j*3;
      box('metal:#d4c6ab', x, y+.05, -4.44, 3.01, 2.9, .32);
      for (let m = 1; m < 8; m++) {
        const h = y + .05 + m*.3625;
        b.quad('#aea48f', [x-1.5,h,-4.274], [x+1.5,h,-4.274], [x+1.5,h+.019,-4.274], [x-1.5,h+.019,-4.274]);
      }
    }
    for (let j = 0; j < 3; j++) {
      box(j === 1 ? '#3d4244' : '#303336', x, 16.25+j*3, -4.53, 3.03, 2.91, .11);
      box(glass, x, 16.25+j*3, -4.435, 3.02, 2.9, .035);
    }
  }
  // Open orange rosette and bilingual wordmark on the middle square.
  const petal = (t, r) => [-.52 + r*Math.cos(t), 9.03 + r*Math.sin(t), -4.185];
  for (let i = -1; i < 11; i++) {
    const a = i*.417, c = a+.417;
    b.quad('#e08a2b', petal(a,.33), petal(a,.77), petal(c,.77), petal(c,.33));
    b.quad('#9e421e', petal(a,.77), petal(a+.12,.89), petal(c-.12,.89), petal(c,.77));
  }
  sign(.62, 8.54, -4.16, 1.7, .65, 'مگامال', '', 'transparent', '#212728');
  sign(0, 7.96, -4.16, 2.84, .61, '', 'MEGA MALL', 'transparent', '#202427');

  box('#26282a', 0, 0, -6.84, 15.6, 4.2, .92);
  box('metal:#603d37', 0, 2.94, -4.93, 15.6, 1.26, 1.07);
  for (const x of [-5.4, 0, 5.4]) {
    box(trim, x, 0, -4.5, 4.55, .045, 1.12);
    box(white, x, 2.53, -4.5, 4.55, .49, 1.12);
    box(lamp, x, 2.505, -4.11, 3.8, .035, .06);
    for (const s of [-1, 1]) {
      box(white, x+s*2.1, 0, -4.5, .35, 2.53, 1.12);
      box('glow:#e5b572', x+s*1.52, .33, -6.32, .14, 2.21, .08);
    }
    for (let j = 0; j < 4; j++) {
      const u = x + (j-1.5)*.96, z = j===1 || j===2 ? -4.42 : -4.53;
      box(glass, u, .06, z, .95, 2.45, .05);
      for (const y of [.05, 1.07, 2.424]) box(silver, u, y, z, .96, .064, .074);
      for (const s of [-1,1]) box(steel, u+s*.46, .06, z, .04, 2.45, .075);
    }
  }

  // Front and rear chords track the fork tips. Middle bents reach farther out.
  const front = [3.3, 5.9, 5.9, 3.3];
  for (let i = 0; i < 4; i++) {
    const x = (i-1.5)*6.3;
    b.disc('stone:#66605c', x, 0, .005, 1.96, 1.58, .015, 20);
    b.lathe(granite, x, 0, .02, [[1.48,0],[1.48,.42],[1.32,.56],[1.05,.59],[.86,1.04],[.86,1.34]], 20);
    b.disc(steel, x, 0, 1.32, .92, .92, .12, 24);
    b.disc(white, x, 0, 1.44, .54, .54, 11.84, 24);
    for (let y = 2.9; y < 13.3; y += 1.48) b.disc(silver, x, 0, y, .546, .546, .026, 20);
    for (let j = 0; j < 9; j++) {
      const a = j*Math.PI*2/9;
      b.ball(j%3 ? '#586440' : '#737f45', x+1.13*Math.cos(a), .69, 1.13*Math.sin(a), .44, .31, .42, 6);
      b.disc(lamp, x+.695*Math.cos(a), .695*Math.sin(a), 1.436, .08, .08, .035, 8);
    }
    for (const z of [-2.4, front[i]]) {
      const p = t => [x, 13.04 + 10.21*t, z*t];
      tube(p(0), p(1), .343, white, 16);
      tube(p(.49), p(.502), .353, silver, 16);
      box(steel, x, 23.15, z, .94, .27, .96);
      if (i===3) continue;
      const dz = z<0 ? 0 : front[i+1]-z;
      const joint = (j,h) => [x+1.05*j, h, z+dz*j/6];
      for (const h of [23.38,24.38]) tube(joint(0,h), joint(6,h), .11, silver);
      for (let j=0; j<6; j++) {
        tube(joint(j,23.38), joint(j,24.38), .057, steel);
        tube(joint(j,23.38+j%2), joint(j+1,24.38-j%2), .069, silver);
      }
    }
    box(silver, x, 23.38, 1.3, .46, 1.09, 10.4);
  }
  box('metal:#a7a399', 0, 24.45, 1.05, 21.6, 1.51, 11.1);
  for (let j=0; j<12; j++) box('metal:#d7d2c7', (j-5.5)*1.8, 24.39, 1.05, 1.78, .07, 11.08);
  const rim = (s, front, top) => [s*(10.8+.65*top), 24.45+1.51*top, front ? 6.6+2.15*top : -4.5];
  for (const s of [-1,1]) b.quad(white, rim(s,0,0), rim(s,1,0), rim(s,1,1), rim(s,0,1));
  b.quad('metal:#d9d5cb', rim(-1,1,0), rim(1,1,0), rim(1,1,1), rim(-1,1,1));
  b.quad(silver, rim(-1,0,0), rim(1,0,0), rim(1,0,1), rim(-1,0,1));
  box(white, 0, 25.96, 2.125, 23, .17, 13.31);
  box(steel, 0, 25.9, 8.73, 22.93, .073, .16);

  // Twin photovoltaic panels on the forecourt poles.
  for (const x of [-13.3, 12.9]) {
    b.disc(steel, x, 9.2, -.93, .18, .18, .53, 12);
    tube([x,-.4,9.2], [x,6.86,9.2], .072);
    tube([x,6.24,9.2], [x+.84,6.24,9.2], .046);
    box(silver, x+.8, 6.19, 9.2, .69, .14, .39);
    box(lamp, x+.8, 6.16, 9.2, .6, .04, .31);
    const pv = (u,v) => [x+u, 6.9-.48*v, 9.2+v];
    b.quad(dark, pv(-.94,-.66), pv(.94,-.66), pv(.94,.66), pv(-.94,.66));
    for (const u of [-.94,0,.94]) tube(pv(u,-.66), pv(u,.66), .039, silver);
    for (const v of [-.66,.66]) tube(pv(-.94,v), pv(.94,v), .039, silver);
  }
}
