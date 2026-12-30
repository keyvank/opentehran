import { Museum, both } from './cultural-kit.js';
const { sin, cos, PI } = Math;
const tau = PI * 2;

function figure(b, x, y, z, s, robe) {
  b.lathe(robe, x, z, y, [[.27 * s, 0], [.12 * s, .56 * s], [.23 * s, .85 * s],
    [.065 * s, .93 * s]], 8, .68);
  b.ball('honey', x, y + 1.04 * s, z, .14 * s, .17 * s);
  b.ball('wood', x, y + 1.15 * s, z, .16 * s, .1 * s);
  for (const k of both) {
    b.rod(robe, [x + k * .16 * s, y + .81 * s, z],
      [x + .29 * k * s, y + .5 * s, z + .08 * s], .066 * s);
  }
}

export class Exhibition extends Museum {
  table(x, z) {
    this.at(x, z, () => {
      this.disc('iron', 0, 0, .1, .06, .06, 3.1, 7);
      this.disc('wood', 0, 0, .88, .68, .68, .09, 14);
      this.lathe('bone', 0, 0, 2.67, [[1.63, 0], [1.65, .21], [0, .69]], 12);
      for (let i = 0; i < 12; i += 2) {
        const p = t => [1.65 * cos(t), 2.892, 1.65 * sin(t)];
        this.quad('jade', p(i * PI / 6), p((i + 1) * PI / 6), [0, 3.38, 0], [0, 3.38, 0]);
      }
      for (const k of both) {
        this.disc('bone', .35 * k, .1, .97, .076, .076, .14, 8);
        this.box('copper', k, .13, 0, .31, .55, .28);
        this.box('earth', k, .64, 0, .48, .09, .53);
        this.box('earth', k * 1.19, .69, 0, .09, .54, .53);
      }
      this.floor('shadow', 0, 0, 4.7, 4.3, .18);
    });
  }
  postbox(x, z) {
    this.at(x, z, () => {
      this.lathe('red', 0, 0, .04, [[.48, 0], [.44, .23], [.35, .29], [.35, 1.59],
        [.48, 1.64], [.43, 1.76], [.12, 1.88], [0, 1.91]], 18);
      this.box('black', 0, 1.32, .35, .47, .085, .06);
      this.box('gold', 0, 1.435, .35, .51, .069, .13);
      this.box('bone', 0, .7, .35, .32, .45, .03);
      for (let i = 0; i < 4; i++) this.box('iron', 0, .8 + .066 * i, .37, .22, .023, .017);
    });
  }
  cage(x, z, w, d, k) {
    this.at(x, z, () => {
      this.box('ash', 0, -.2, 0, w, .46, d);
      this.box('bone', 0, 3.3, 0, w, .2, d);
      for (const j of both) {
        this.box('ash', 0, -.1, j * d / 2, w, 3.5, .15);
        this.box('earth', 0, .68, j * 1.91, 4.5, .19, 1.24);
        this.box('bone', 0, .87, j * 1.91, 4.46, .21, 1.21);
      }
      this.box('bone', k * w / 2, -.1, 0, .22, 3.4, d);
      for (let i = -10; i <= 10; i++) this.box('iron', -k * w / 2, .16, i * .26, .057, 3.12, .057);
      for (const y of [.5, 1.93]) this.box('iron', -k * w / 2, y, 0, .095, .125, d);
      this.box('lamp', 0, 3.16, 0, 1.63, .16, .21);
    });
  }
  case(x, z, w, d, exhibit) {
    this.at(x, z, () => {
      this.box('wood', 0, -.19, 0, w * .85, 1.1, d * .85);
      this.box('copper', 0, .9, 0, w, .09, d);
      this.box('blue', 0, .99, 0, w - .07, .065, d - .07);
      this.box('lamp', 0, 2.01, 0, w - .1, .042, d - .1);
      this.box('copper', 0, 2.05, 0, w, .072, d);
      for (const k of both) for (const j of both)
        this.box('gold', k * (w - .05) / 2, .99, j * (d - .05) / 2, .035, 1.1, .035);
      if (exhibit === 'coin' || exhibit === 'stamps') {
        this.box('teal', 0, 1.05, -.13, w * .92, .85, .09);
        for (let i = -3; i <= 3; i++) for (let j = 0; j < 3; j++) {
          const a = i * w / 8, y = 1.19 + .27 * j;
          if (exhibit === 'coin') {
            // Medallions sit against velvet. One fan per face rather than
            // two spheres per coin in the Sepah and Melli case banks.
            const p = t => [a + .1 * cos(t), y + .1 * sin(t), -.055];
            for (let n = 0; n < 8; n += 2)
              this.quad((i + j) % 2 ? 'gold' : 'ash', [a, y, -.043], p(n * PI / 4),
                p((n + 1) * PI / 4), p((n + 2) * PI / 4));
            this.wall('copper', [a - .026, -.039], [a + .026, -.039], y - .036, .072);
          } else this.panel('print', (i + 3 + j) % 8, 4, 2, a, y - .11, -.076, .16, .225);
        }
      } else if (exhibit === 'book') {
        for (const k of both) {
          this.box('earth', k * .295, 1.12, -.04, .6, .76, .12);
          this.box('bone', k * .295, 1.15, .02, .543, .7, .07);
          this.box('tile', k * .295, 1.61, .065, .47, .19, .02);
          for (let j = 0; j < 10; j++)
            this.box(j % 4 ? 'iron' : 'red', k * .294, 1.21 + j * .038, .064, .39 + .06 * sin(j), .015, .024);
        }
      } else if (exhibit === 'telegraph') {
        this.box('earth', 0, 1.05, 0, 1.55, .14, .6);
        for (const k of both) {
          const a = k * .46;
          this.disc('gold', a, 0, 1.18, .16, .16, .55, 10);
          for (let i = 0; i < 8; i++) this.disc('wood', a, 0, 1.24 + i * .05, .176, .176, .03, 10);
        }
        this.box('iron', 0, 1.76, 0, 1.77, .05, .11);
        this.disc('black', .81, 0, 1.81, .11, .11, .1, 8);
      } else if (exhibit === 'music') {
        for (const k of both) {
          const a = k * .35;
          this.ball('copper', a, 1.25, 0, .19, .19, .065);
          this.ball('copper', a, 1.44, 0, .145, .134, .066);
          this.box('wood', a, 1.34, .064, .067, .54, .058);
          for (const j of both) this.box('bone', a + j * .018, 1.19, .1, .009, .65, .019);
        }
      } else if (exhibit === 'dolls') {
        for (let i = -2; i <= 2; i++) figure(this, i * .62, 1.06, 0, .69, ['jade', 'rose', 'gold', 'red', 'green'][i + 2]);
      } else if (exhibit === 'ceramic') {
        this.lathe('tile', 0, 0, 1.06, [[.18, 0], [.31, .29], [.25, .48],
          [.12, .59], [.11, .77], [.18, .83]], 20);
        for (const y of [1.32, 1.39]) this.disc('gold', 0, 0, y, .31, .31, .016, 20);
      } else {
        this.lathe('gold', 0, 0, 1.08, [[.39, 0], [.43, .14], [.39, .16], [.44, .43], [.49, .51]], 16);
        this.ball('red', 0, 1.5, 0, .41, .32);
        for (let i = 0; i < 12; i++) {
          const a = i * PI / 6;
          this.ball(i % 2 ? 'jade' : 'ice', .43 * cos(a), 1.36, .43 * sin(a), .072, .078, .071, 6);
          this.rod('gold', [.48 * cos(a), 1.59, .48 * sin(a)], [0, 1.88, 0], .032);
        }
      }
    });
  }
  statue(x, z, w, d, art) {
    this.at(x, z, () => {
      this.disc('ash', 0, 0, -.38, w * .49, d * .49, .84, 14);
      this.disc('bone', 0, 0, .46, w * .51, d * .51, .13, 14);
      this.floor('shadow', 0, 0, 2.8 * w, 2.8 * d, .181);
      if (art === 'bust') {
        this.box('bone', 0, .59, 0, .95, 1.12, .85);
        this.box('copper', 0, 1.18, .43, .72, .29, .05);
        this.ball('copper', 0, 1.83, 0, .51, .31, .26);
        this.ball('copper', 0, 2.21, .02, .23, .326, .247);
        this.ball('wood', 0, 2.38, -.033, .235, .181, .231);
        this.ball('copper', 0, 2.19, .254, .048, .075, .058);
        this.ball('wood', 0, 2.088, .216, .12, .038, .052);
      } else if (art === 'camera') {
        for (let i = -1; i < 2; i++)
          this.rod('wood', [.49 * sin(i * tau / 3), .61, -.49 * cos(i * tau / 3)], [0, 1.47, 0], .049);
        for (let i = 0; i < 13; i++) {
          const a = i % 2 ? .06 : 0;
          this.box(i % 2 ? 'black' : 'iron', 0, 1.52 + a / 2, .29 - .05 * i, .89 - a, .65 - a, .05);
        }
        this.box('copper', 0, 1.44, .34, 1.01, .8, .09);
        this.rod('black', [0, 1.85, .37], [0, 1.85, .71], .26, .22, 14);
        this.ball('azure', 0, 1.85, .71, .17, .17, .04);
      } else if (art === 'globe') {
        this.lathe('gold', 0, 0, .59, [[.62, 0], [.34, .24], [.14, .44], [.47, .61]], 14);
        this.ball('jade', 0, 1.89, 0, .81, .81, .81, 24);
        for (let j = 0; j < 130; j++) {
          const a = j * 2.4, t = Math.acos(1 - j / 65);
          const dx = cos(a) * sin(t), dy = cos(t), dz = sin(a) * sin(t);
          this.rod(['gold', 'ice', 'red', 'gold'][j % 4], [.75 * dx, 1.89 + .75 * dy, .75 * dz],
            [.875 * dx, 1.89 + .875 * dy, .875 * dz], .12, 0, 5);
        }
      } else if (art === 'bell') {
        for (const k of both) this.box('wood', .81 * k, .58, 0, .15, 2.4, .14);
        this.box('wood', 0, 2.8, 0, 2.36, .21, .28);
        this.lathe('copper', 0, 0, 1.42, [[.55, 0], [.57, .12], [.43, .28], [.34, 1], [.18, 1.15], [.06, 1.43]], 16);
        this.disc('gold', 0, 0, 1.3, .11, .11, .15);
      } else if (art === 'dove' || art === 'sails') {
        for (const k of both) for (let j = 0; j < 5; j++) {
          const a = w * (.42 - .044 * j) * k;
          this.rod(art === 'dove' ? 'white' : k === 1 ? 'red' : 'teal',
            [0, .6, -.063 * j], [a, .86 + w * (.87 - .09 * j), -.19 * j], w * .112, .02);
        }
        if (art === 'dove') {
          this.ball('bone', 0, 1.4, .12, .28, .54, .31);
          this.ball('white', .11, 1.92, .18, .21);
          this.rod('gold', [.29, 1.9, .18], [.54, 1.8, .18], .085, 0);
        }
      } else {
        const point = t => art === 'figure' ?
          [1.4 * sin(2 * t), 3 + 2.37 * cos(t), .61 * sin(3 * t)] :
          [.39 * w * sin(t), .61 + .43 * w * (1 + cos(t)), .29 * w * sin(2 * t)];
        const n = art === 'frame' ? 4 : 32;
        for (let i = 0; i < n; i++) this.rod(art === 'figure' ? 'gold' : art === 'frame' ? 'jade' : 'red',
          point(i * tau / n), point((i + 1) * tau / n), w * .062);
        this.ball('copper', 0, .61 + .42 * w, 0, .154 * w);
      }
    });
  }
}
