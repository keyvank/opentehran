import * as T from '../vendor/three.module.min.js';
import { courts } from './cultural-plan.js';
import { both, palette } from './cultural-kit.js';
import { Exhibition } from './cultural-exhibits.js';

const { sin, cos, PI } = Math, tau = PI * 2;

function turret(b, x, z, h, color) {
  b.at(x, z, () => {
    b.box(color, 0, -.7, 0, 5.85, h + .7, 5.85);
    b.box('ash', 0, h, 0, 7, .37, 7);
    b.box('iron', 0, h + .37, 0, 5.74, 2.67, 5.74);
    b.box('bone', 0, h + 3, 0, 7.3, .24, 7.3);
    b.box('copper', 0, h + 3.24, 0, 6.46, .22, 6.46);
    b.rod('iron', [0, h + 3.4, 0], [0, h + 6.4, 0], .052);
    b.ball('neon', 0, h + 6.4, 0, .13);
    for (const k of both) for (let i = -2; i <= 2; i++) {
      b.box('lamp', i * 1.08, h + .93, k * 2.89, .93, 1.64, .034);
      b.box('lamp', k * 2.89, h + .93, i * 1.08, .034, 1.64, .93);
      for (const y of [2.4, 6.6]) {
        b.box('iron', i * .93, y, k * 2.94, .36, 1.72, .042);
        b.box('iron', k * 2.94, y, i * .93, .042, 1.72, .36);
      }
    }
    for (const y of [1, h - .72]) b.box('ash', 0, y, 0, 6.17, .24, 6.17);
    b.floor('shadow', 0, 0, 15, 15, .175);
  });
}

function marquee(b, x, z, y, w, d, color) {
  b.box(color, x, y, z + d / 2, w, .4, d);
  b.box('lamp', x, y - .06, z + d, w - .12, .07, .11);
  for (let j = -w / 2 + 1; j < w / 2; j += 1.72)
    b.disc('lamp', x + j, z + d * .74, y - .09, .16, .16, .08, 7);
  b.floor('lampPool', x, z + d * .75, w, d * 2.4, .216);
}

function pitched(b, x, z, y, w, d, rise, key) {
  for (const k of both) {
    const u = x + w * k / 2, a = z + d / 2, c = z - d / 2;
    b.quad(key, [u, y, c], [u, y, a], [x, y + rise, a], [x, y + rise, c]);
    b.quad(key, [x - w / 2, y, z + k * d / 2], [x + w / 2, y, z + k * d / 2],
      [x, y + rise, z + k * d / 2], [x, y + rise, z + k * d / 2]);
  }
}

const architecture = {
  qasr(b) {
    b.at(0, 7, () => {
      b.vault('clay', 0, -7, 7, 7.9, 3.32, 6.06, 8.6, 'wheat');
      b.box('shadowLine', 0, 8.36, 0, 13.4, .35, 14.4);
      b.sign(0, 0, 6.64, 7.16, 5.85);
      for (const k of both) {
        b.box('wheat', 5.75 * k, -.52, 7.18, .53, 8.91, .61);
        for (const z of [-5, -2, 1, 4]) {
          b.box('iron', 3.92 * k, .13, z, .1, 3.31, .12);
          b.box('lamp', 3.79 * k, 2.82, z, .23, .6, .24);
        }
      }
      for (let i = -5; i <= 5; i++) b.box('clay', 1.15 * i, 8.71, 6.5, .76, .52, .9);
    });
    for (const k of both) {
      b.at(k * 21, 5, () => {
        for (let i = 0; i < 7; i++)
          b.arch('wheat', k * (i * 4.7 - 14.1), 3.29, 5.68, 1.93, 1.26, .24);
        b.box('wheat', 0, 4.99, 5.54, 33, .24, .26);
      });
    }
    b.at(28, 52.5, () => {
      marquee(b, 0, 6.5, 3.5, 33, 2.6, 'teal');
      b.sign(1, 0, 3.98, 6.67, 6);
      for (let j = -7; j <= 7; j++) b.box('bone', j * 2.13, 3.09, 9.09, .91, .82, .09);
    });
    b.at(0, 134, () => {
      b.vault('clay', 0, -3.87, 3.87, 6.84, 3.13, 4.78, 6.54);
      b.sign(0, 0, 5.22, 4.1, 4.9);
    });
  },
  wing(b) {
    b.at(0, 24, () => {
      b.box('bone', 0, 5.14, 0, 6.1, 4.05, 13);
      b.box('bone', 0, 8.96, 0, 17, 1.17, 13.2);
      b.sign(0, 0, 5.53, 6.71, 7.39);
      for (const k of both) {
        b.box('ash', 3.12 * k, -.61, 6.62, .42, 6.01, .51);
        for (let i = 0; i < 22; i++)
          b.box('iron', k * 2.95, .15, -6.31 + .57 * i, .087, 4.93, .075);
        b.box('iron', k * 2.95, 1.39, 0, .13, .1, 12.73);
        b.box('lamp', k * 2.19, 5.07, 0, .11, .073, 11);
        b.box('bone', k * 31, 8.8, 0, 6.8, 4.7, 13);
        b.bays(6.5, k * 31, 6.8, 13.1, 3, 'bars');
      }
      for (let i = -2; i <= 2; i++) b.box('iron', i * 1.44, 8.02, 6.67, .78, 1.11, .13);
    });
    turret(b, 81, -16, 11.6, 'clay');
    turret(b, 63, -16, 9.7, 'clay');
    b.at(72, -16, () => {
      b.box('clay', 0, 5, 0, 12.4, 1.5, 3);
      b.sign(1, 0, 5.01, 1.6, 6.34);
    });
    b.at(-94, -41, () => {
      b.disc('bone', 0, 0, -.4, 2, 2, 5.53, 8);
      b.lathe('red', 0, 0, 5.18, [[5.97, 0], [5.97, .18], [.18, 2.38], [0, 2.73]], 8);
      for (let i = 0; i < 8; i++) {
        const t = (i + .5) * PI / 4, u = 4.7 * cos(t), v = 4.7 * sin(t);
        b.lathe('marble', u, v, -.64, [[.32, 0], [.32, 1], [.2, 1.17], [.19, 4.42], [.43, 4.97], [.46, 5.92]], 9);
        b.rod('copper', [u * 1.27, 5.32, v * 1.27], [0, 7.71, 0], .049);
      }
      b.disc('bone', 0, 0, 5.02, 6, 6, .16, 8);
      b.sign(2, 0, 2.17, 2.02, 3.7);
      b.floor('lampPool', 0, 0, 13, 13, .224);
    });
  },
  watch(b) {
    turret(b, 0, 0, 10.1, 'wheat');
    b.at(0, 0, () => b.sign(0, 0, 4.31, 3.15, 5.57), PI);
    for (const k of both) for (let i = 0; i < 8; i++)
      b.arch('honey', k * (5.7 + i * 3.8), 2.1, 1.62, 1.69, 1.18, .16);
  },
  artists(b) {
    b.at(0, 0, () => {
      marquee(b, 0, 9.98, 4.48, 13.1, 4.15, 'bone');
      b.box('bone', 0, 4.82, 13.6, 13.1, .83, 1.05);
      b.sign(1, 0, 4.53, 14.23, 6.46);
      for (const k of both) b.panel('glass', 1, 5, 2, k * 1.77, 7.26, 10.13, 3.17, 4.12);
      b.box('russet', 0, 12.7, 0, 18.5, 2.63, 18);
      for (let i = -3; i <= 3; i++) b.box('iron', i * 2, 13.35, 10.19, 1.22, .61, .26);
      for (const k of both) {
        b.box('wood', 5.65 * k, 5.72, 10.27, .33, 6.95, .27);
        for (let i = 0; i < 4; i++) b.art(i, k * (7.2 + i * 4.2), 1.06, i ? 5.34 : 10.4);
      }
    });
    b.at(101, -39.5, () => {
      marquee(b, 0, 8.45, 5.2, 31, 3.93, 'iron');
      b.sign(2, 0, 5.61, 8.67, 9.5);
      for (const k of both) for (let i = 0; i < 6; i++) {
        b.art(4 + i % 4, k * (11.4 + i * 4.4), .99, 8.87, 2.52, 3.6);
        b.box('russet', k * (13.5 + i * 4.4), .48, 8.72, .52, 8.84, .71);
      }
      for (let i = -5; i <= 5; i++) b.box('neon', i * 2.44, 5.51, 12.43, 2.22, .097, .08);
    });
    b.at(23, -73, () => b.sign(0, 0, .69, 2.21, 3.72));
  },
  negar(b) {
    b.at(0, -1.5, () => {
      b.vault('honey', 0, 6.4, 7.5, 6, 2.71, 4.44, 6.74, 'tile');
      b.sign(1, 0, 4.97, 7.68, 6.11);
      b.box('tile', 0, 6.68, 6.79, 45, .22, .2);
      for (const k of both) for (let i = 0; i < 3; i++)
        b.box('wheat', k * (3.5 + i * 4.1), -.57, 6.92, .54, 7.18, .76);
    });
    b.at(29, 77, () => {
      marquee(b, 0, 3, 2.9, 16, 2.3, 'green');
      b.sign(2, 0, 2.85, 5.43, 4.32);
    }, PI);
    for (const k of both) {
      b.at(30 * k, 29, () => {
        pitched(b, 0, 0, 7.99, 19, 12, 1.25, 'earth');
        b.box('tile', 0, 7.11, 5.61, 17.9, .18, .27);
      });
    }
    b.at(0, 34, () => {
      b.box('earth', 0, 3.44, 0, 25, .36, .56);
      for (const k of both) b.box('wheat', k * 11, -.67, 0, .37, 4.2, .38);
      b.sign(0, 0, 3.01, .34, 6.33);
    });
  },
  moghadam(b) {
    b.at(1, -11, () => {
      b.vault('honey', 0, 3.95, 4.3, 6, 2.5, 4.35, 6.74, 'tile');
      b.sign(0, 0, 5.04, 4.47, 5.95);
      b.box('tile', 0, 6.56, 4.23, 26, .28, .17);
    });
    b.at(-10, -1, () => {
      b.lathe('honey', 0, 0, -.6, [[2, 0], [2, 7.6], [2.28, 8.08], [2.28, 9.1], [0, 9.1]], 16);
      b.lathe('tile', 0, 0, 6.8, [[2.03, 0], [2.29, .72]], 16);
      for (let i = 0; i < 12; i++) {
        const t = i * PI / 6;
        b.box('wheat', 2 * cos(t), 8.48, 2 * sin(t), .67, .77, .67);
        b.box('blue', 1.93 * cos(t), 4.66, 1.93 * sin(t), .39, 1.5, .39);
      }
    });
    b.at(12.5, 1.3, () => {
      for (let j = -1; j <= 1; j++) {
        b.arch('tile', 4.2 * j, 2.32, 2.32, 1.81, 1.26, .31, true);
        b.panel('glass', 4, 5, 2, j * 4.2, .62, .11, 3.2, 3.16);
      }
      b.box('tile', 0, 3.79, 1.36, 13, .42, 2.84);
      b.box('blue', 0, 4.21, 1.36, 13.33, .19, 2.87);
    }, PI / 2);
    b.at(10.75, 14, () => {
      b.vault('honey', 0, -2, 2, 4.51, 2.39, 3.54, 4.89, 'tile');
      b.sign(0, 0, 3.81, 2.13, 3.98);
    });
    b.at(-5, 14, () => {
      b.box('tile', 0, .73, 2.18, 24, 1.94, .17);
      for (let j = -3; j <= 3; j++) b.art(4 + Math.abs(j), j * 3.15, .93, 2.36, 1.01, 1.5);
    }, PI);
  },
  malek(b) {
    b.box('honey', 0, 13.96, -.4, 38, 5.8, 22);
    b.box('bone', 0, 19.76, -.4, 38.6, .38, 22.6);
    b.box('tile', 0, 17.33, 10.67, 36, 1.1, .13);
    for (const k of both) {
      b.box('honey', 7.3 * k, -.71, 18.81, 2.81, 17.22, 7.95);
      b.box('tile', 6.33 * k, .14, 22.84, .75, 10.31, .21);
      for (let j = 0; j < 5; j++) {
        const u = (10.08 + j * 4.63) * k;
        b.box('wheat', u, .19, 15.26, .47, 13.29, .53);
        b.box('tile', u + k * 2.17, 6.73, 15.24, 3.9, 1.21, .22);
      }
    }
    b.vault('honey', 0, 14.82, 22.78, 11.8, 7.94, 13.58, 16.51, 'tile');
    b.arch('tile', 0, 7.95, 22.92, 6.3, 6, .56);
    b.sign(0, 0, 14.26, 22.98, 8.68, 1.86);
    b.box('bone', 0, 16.48, 18.75, 18.05, .39, 8.6);
    b.box('tile', 0, 7.5, 15.19, 11.91, 1.87, .43);
  },
  post(b) {
    for (const k of both) {
      for (let j = 0; j < 15; j++) {
        const x = k * (9 + 4.2 * j);
        b.box('wheat', x, -.85, 20.25, .75, 14.9, .84);
        b.box('bone', x, .48, 20.62, .92, 1.11, .37);
        b.box('bone', x, 12.54, 20.65, 1.06, .48, .55);
      }
      b.box('bone', k * 40, 6.69, 20.18, 65, .41, .49);
      b.box('bone', k * 40, 13.21, 20.45, 65, .27, .54);
      b.box('wheat', k * 8, -.89, 20.88, 2, 16.93, 2.14);
      b.box('wheat', k * 70, 13.42, 14, 6.3, 2.25, 14.1);
      b.box('lamp', k * 7.93, 2.93, 22.03, .4, 1.35, .39);
    }
    b.vault('wheat', 0, 20, 21.9, 14, 3.7, 5.96, 15.91, 'bone');
    b.sign(0, 0, 6.69, 22.14, 8.75);
    for (const k of both) b.panel('glass', 1, 5, 2, 4.5 * k, 8.53, 22.03, 2.4, 5.32);
    b.box('bone', 0, 15.86, 20.98, 18.5, .47, 2.8);
    b.box('blue', 0, 9.09, 22.05, 4.7, 3.94, .21);
    b.disc('copper', 0, 20, 16.31, .12, .12, 4);
    // Letter and winged post emblem over the doors.
    b.box('gold', 0, 10, 22.27, 3.7, 2.13, .13);
    for (const k of both) {
      b.rod('blue', [1.84 * k, 12.04, 22.38], [0, 10.8, 22.38], .104);
      for (let j = 0; j < 3; j++)
        b.box('gold', k * (3.58 + j * .41), 10.24 + j * .61, 22.21, 2.21 + j * .54, .33, .19);
    }
  },
  ebrat(b) {
    const p = (t, r, h) => [r * sin(t), h, r * cos(t)];
    for (let i = 0; i < 24; i++) {
      const a = i * PI / 12, c = a + PI / 12;
      if (i !== 0) b.rod('iron', p(a, 13, -.74), p(a, 13, 12.6), .2);
      for (const y of [4, 8, 12]) {
        b.quad('ash', p(a, 12.75, y), p(c, 12.75, y), p(c, 17, y), p(a, 17, y));
        b.rod('iron', p(a, 12.75, y), p(c, 12.75, y), .13);
        b.rod('iron', p(a, 12.75, y + 1.23), p(c, 12.75, y + 1.23), .059);
        for (let j = 0; j < 8; j++) {
          const t = a + j * PI / 96;
          b.rod('iron', p(t, 12.75, y), p(t, 12.75, y + 1.23), .023, .023, 4);
        }
        if (i % 3 === 1) b.ball('lamp', ...p(a, 14, y - .14), .16);
      }
    }
    b.box('ash', 0, 4, 21, 6, 8, 10);
    b.sign(0, 0, 4.28, 26.11, 5.67);
    b.sign(0, 0, 2.24, -15.21, 5.67);
  },
  peace(b) {
    marquee(b, 0, 6, 3.72, 22, 2.84, 'white');
    b.sign(0, 0, 4.18, 6.26, 6.27);
    for (const k of both) {
      for (let j = 0; j < 6; j++) {
        b.rod('white', [0, 5.24, .77 + j], [k * 13.9, 7.66 - j * .34, 1 + j], .37, .1);
        b.box('teal', k * (5.2 + 1.55 * j), .31, 6.31, .2, 3.52, .54);
      }
    }
  },
  marble(b) {
    b.lathe('tile', 0, 0, 13.4, [[9, 0], [9, 2.3], [9.58, 3], [9.4, 5.7],
      [8.36, 7.4], [6.2, 9.64], [3.1, 11.27], [0, 12.6]], 40);
    b.lathe('gold', 0, 0, 15.56, [[9.52, 0], [9.58, .24]], 40);
    b.rod('gold', [0, 25.72, 0], [0, 27.5, 0], .147, .04);
    b.ball('gold', 0, 26.73, 0, .33);
    for (let i = 0; i < 24; i++) {
      const a = tau * i / 24;
      b.box('marble', 9 * sin(a), 13.31, 9 * cos(a), .62, 2.27, .62);
      b.ball('ice', 9 * sin(a), 14.9, 9 * cos(a), .33, .44);
    }
    b.at(0, -.5, () => {
      b.box('marble', 0, 11.4, 21.4, 18.5, 1.79, 5.6);
      b.box('gold', 0, 12.52, 21.4, 18.64, .19, 5.74);
      b.box('marble', 0, 6.24, 21.4, 17.5, .46, 4.56);
      b.sign(0, 0, 11.49, 24.3, 6.23);
      b.panel('glass', 4, 5, 2, 0, 6.63, 19.62, 5, 4.8);
      b.arch('gold', 0, 10.14, 19.79, 2.5, 1.36, .17, true, 6.64);
      b.vault('marble', 0, 19.45, 20.16, 8, 2.95, 5, 6, 'copper');
    });
  },
  quran(b) {
    for (const k of both) {
      const x = k * 19;
      b.at(x, 0, () => {
        b.disc('wheat', 0, 0, -.35, 4.5, 4.5, 1.2, 8);
        b.lathe('teal', 0, 0, .85, [[4.39, 0], [.3, 2.81], [0, 2.92]], 8);
        for (let j = 0; j < 8; j++) b.rod('bone', [0, 3.72, 0], [4.42 * cos(j * PI / 4), .86, 4.42 * sin(j * PI / 4)], .12);
      });
      for (let i = 0; i < 4; i++) b.arch('tile', k * (4.59 + 1.76 * i), 2.66, 5.26, .7, 1.09, .12, true);
    }
    b.box('tile', 0, 4.06, 5.11, 22, .81, .21);
    b.sign(0, 0, 3.98, 5.33, 5.23);
  },
  jewels(b) {
    b.disc('ash', 0, -16, -1.6, 19.5, 18.5, 16.4, 36);
    for (let j = 0; j < 17; j++) {
      const t = PI * j / 16;
      b.box('bone', 19.42 * cos(t), -1.31, -16 - 18.46 * sin(t), .53, 16.38, .52);
    }
    for (const k of both) for (let j = 0; j < 8; j++) {
      const x = k * (5.5 + j * 1.94);
      b.box('bone', x, -.87, 31.32, .61, 15.33, .77);
      b.box('copper', x, 2.71, 31.77, .12, 9.41, .15);
    }
    marquee(b, 0, 31, 5.7, 13, 5, 'teal');
    b.sign(0, 0, 6.27, 31.18, 8.53);
    for (let j = 0; j < 7; j++) {
      const a = PI * j / 3.5;
      b.rod('gold', [0, 11.31, 31.36], [1.73 * cos(a), 11.31 + 1.73 * sin(a), 31.36], .19, .035);
    }
    b.ball('jade', 0, 11.31, 31.45, .72, .72, .42);
  },
  melli(b) {
    b.box('bone', 0, 11.41, 18, 36, 1.91, 7.72);
    b.box('copper', 0, 13.28, 18, 36.2, .22, 7.92);
    b.sign(0, 0, 11.53, 22.05, 7.44, 1.58);
    for (const k of both) {
      for (let j = 1; j <= 3; j++) {
        const x = k * j * 5;
        b.box('bone', x, 10.77, 20, 2.3, .61, 1.52);
        for (const s of both) {
          b.ball('copper', x + .85 * s, 11.09, 20, .52, .31, .48, 7);
          b.rod('copper', [x + .89 * s, 11.32, 20], [x + 1.13 * s, 11.84, 20], .17, .03);
        }
      }
      for (let i = 0; i < 10; i++) b.box('marble', k * (16 + 2.63 * i), 12, 15.2, .34, 1.66, .64);
    }
    b.panel('glass', 1, 5, 2, 0, 5.35, 15.06, 8.87, 5.58);
  },
  sardar(b) {
    b.at(0, -11.5, () => {
      b.box('bone', 0, 4.46, 1.64, 13, .39, 3.2);
      b.box('bone', 0, 8.33, 1.64, 13, .59, 3.2);
      b.sign(0, 0, 4.27, 3.43, 5.14);
      pitched(b, 0, 1.62, 8.93, 14.2, 4, 2.33, 'wood');
      for (let i = -10; i <= 10; i++) b.box('copper', i * .51, 4.75, 3.02, .087, 1.12, .09);
      b.box('wood', 0, 5.74, 3, 10.6, .17, .17);
      b.panel('glass', 4, 5, 2, 0, .54, .24, 2.3, 3.4);
    }, PI);
  },
  argo(b) {
    for (const [x, z, y, w, d] of [[-4.5, 12.5, 9.1, 11.3, 12.6], [6.5, 12.5, 9.1, 11.3, 12.6],
      [-3, -13, 9.52, 15.5, 12.64]]) {
      b.at(x, z, () => {
        b.box('iron', 0, y, 0, w - .86, 1.23, d - .76);
        for (const k of both) for (let i = -3; i <= 3; i++) {
          b.box('lamp', .13 * i * w, y + .09, k * (d - .75) / 2, w * .12, 1.07, .11);
          b.box('lamp', k * (w - .83) / 2, y + .09, .13 * i * d, .13, 1.07, d * .12);
        }
        b.box('bone', 0, y + 1.2, 0, w, .46, d);
        pitched(b, 0, 0, y + 1.65, w, d, 2.68, 'bone');
      });
    }
    b.at(4.5, -6, () => {
      b.lathe('clay', 0, 0, -.54, [[1.23, 0], [.69, 23], [.94, 23.31], [.94, 24.7], [.67, 24.7]], 14);
      for (let i = 0; i < 8; i++) b.disc('iron', 0, 0, 2 + i * 2.86, 1.24 - i * .061, 1.24 - i * .061, .12, 14);
    });
    b.vault('clay', -3, -7, -6.56, 6.82, 2.63, 5.47, 7.64);
    b.sign(0, -3, 5.93, -6.38, 5.8);
    b.at(1, 12.5, () => {
      b.sign(0, 0, 1.94, 6.32, 4.52);
      for (const k of both) b.art(5, k * 5, 1.24, 6.33, 2.4);
    });
  },
  vahdat(b) {
    b.at(17, .5, () => {
      b.box('bone', 0, 15.91, -4, 35, 3.13, 39);
      b.box('honey', 0, 18.99, -13.6, 26, 6.94, 19.3);
      b.box('ash', 0, 25.87, -13.6, 26.4, .58, 19.73);
      for (let i = -6; i <= 6; i++) {
        b.panel('glass', i % 4 ? 1 : 6, 5, 2, i * 2.69, 6.62, 25.85, 2.63, 7);
        b.box('copper', i * 2.69, 6.53, 25.94, .17, 7.25, .48);
      }
      b.box('bone', 0, 13.66, 27.1, 37, 2.17, 5.7);
      b.box('gold', 0, 13.58, 29.97, 36.8, .14, .22);
      marquee(b, 0, 25.4, 6, 36, 5.02, 'earth');
      b.sign(0, 0, 6.54, 30.43, 8);
      for (const k of both) for (const i of [0, 1]) b.art(4 + i, k * (11.72 + i * 3.51), 1.21, 25.91, 2.7);
      b.floor('lampPool', 0, 26, 18, 16, .21);
    });
    b.sign(1, -18.5, 5.14, 21.3, 6.58);
    marquee(b, -18.5, 21, 4.7, 18, 3.92, 'red');
    for (const k of both) for (let i = 0; i < 4; i++) {
      const x = -18.5 + k * (5.05 + i * 3);
      b.box('bone', x, .36, 21.33, .32, 10.96, .64);
      b.box('gold', x, 9.77, 21.74, .44, 1.02, .19);
    }
  },
  pavilion(b) {
    b.box('earth', 0, 14.81, 0, 17.91, .56, 16.74);
    b.box('wheat', 0, 15.34, 0, 9, 4.55, 8);
    for (const k of both) for (let i = -3; i <= 3; i++) {
      b.box('wood', i * 2.5, 15.37, k * 6.97, .23, 4.72, .23);
      b.box('wood', k * 7.49, 15.37, i * 2.33, .23, 4.72, .23);
      b.box('wheat', k * 7.4, 15.35, i * 2.33, .35, 1.01, 2.37);
      b.box('wheat', i * 2.5, 15.35, k * 6.92, 2.53, 1.01, .35);
    }
    b.box('wood', 0, 19.81, 0, 18.67, .5, 17.6);
    b.lathe('green', 0, 0, 20.25, [[10, 0], [5.47, 1.92], [4.1, 2.21], [.49, 3.31], [0, 4.73]], 8);
    b.ball('gold', 0, 25, 0, .25);
    for (const y of [5, 9.7, 14.2]) b.box('tile', 0, y, 0, 16.3, .31, 15.32);
    b.sign(0, 0, 5.42, 7.82, 6.04);
    for (const y of [6.9, 10.61]) b.panel('glass', 4, 5, 2, 0, y, 7.58, 2.9, 3.19);
  },
  photo(b) {
    marquee(b, 0, 5, 4.1, 14, 1.8, 'iron');
    b.sign(0, 0, 4.67, 5.2, 5.93);
    for (const k of both) for (let i = 0; i < 5; i++) {
      const u = k * (4 + 1.09 * i);
      b.box('iron', u, .24, 5.19, .29, 6.04, .31);
      b.box('lamp', u, 5.62, 5.46, .22, .39, .03);
      b.box('lamp', u, .57, 5.46, .22, .39, .03);
    }
  },
  glass(b) {
    for (const k of both) for (let j = 0; j < 3; j++) {
      const u = k * (3.51 + j * 1.99);
      b.art(4 + j, u, 1, 3.37, 1.49);
      b.box('tile', u, 3.65, 3.15, 1.26, .5, .28);
    }
    b.sign(0, 0, 4.67, 3.34, 5.38);
    b.box('tile', 0, 8.66, 3.32, 16.97, .31, .29);
    b.arch('bone', 0, 6.69, 3.39, 2, 1.47, .24, true, 6.2);
    b.panel('glass', 4, 5, 2, 0, 6.05, 3.09, 3.89, 2.1);
  },
  saba(b) {
    b.sign(0, 0, 3.81, 3.33, 5.34);
    b.box('tile', 0, 5.16, 3.16, 9.28, .36, .34);
    b.vault('honey', 0, 2.9, 3.16, 5.7, 2.08, 3.5, 3.75);
    for (const k of both) {
      b.box('wood', 3.22 * k, .1, 3.23, .53, 3.69, .36);
      b.box('lamp', k * 3.21, 2.53, 3.49, .21, .53, .25);
    }
  },
  petrol(b) {
    b.box('bone', 1.4, 4.18, 2, 16.9, .92, 6.1);
    b.box('red', 1.4, 4.69, 2, 17.07, .24, 6.23);
    for (const x of [-5.5, 8.3]) b.disc('red', x, 2, -.44, .23, .23, 4.7, 8);
    b.sign(0, 1.4, 4.04, 5.29, 6.12, 1.23);
    for (const [j, x] of [-4, -.4, 3.2, 6.8].entries()) {
      const color = ['red', 'jade', 'red', 'gold'][j];
      b.box('iron', x, .15, 2, .9, .2, .71);
      b.box(color, x, .35, 2, .73, 1.41, .62);
      b.box('white', x, 1.2, 2.32, .64, .5, .06);
      for (const k of both) b.box('black', x + k * .13, 1.39, 2.36, .18, .16, .04);
      b.ball('ice', x, 2.05, 2, .264, .289, .12);
      b.rod('iron', [x + .32, 1.61, 2], [x + .58, .69, 2], .036);
      b.rod('iron', [x + .58, .69, 2], [x + .34, .55, 2], .036);
      b.box('lamp', x, 4.1, 2, .56, .11, 1.99);
    }
    b.sign(1, 10, 4.11, -12.64, 6.35);
    for (let i = 0; i < 12; i++)
      b.box(i % 2 ? 'rose' : 'jade', 5.5 + .81 * i, 5.94, -12.76, .52, 1.15, .41);
  },
  power(b) {
    b.sign(0, 0, 7.17, 15.4, 8.44);
    b.box('ash', 0, .13, 6, 6, .5, 3);
    b.rod('teal', [-2.46, 1.84, 6], [2.41, 1.84, 6], 1.24, 1.24, 22);
    for (const k of both) b.ball('copper', 2.43 * k, 1.84, 6, .32, 1.26, 1.26, 14);
    for (let i = -8; i <= 8; i++)
      b.rod('copper', [i * .24, 1.84, 6], [i * .24 + .08, 1.84, 6], 1.31, 1.31, 22);
    for (const k of both) {
      const x = k * 15;
      for (const j of both) {
        b.rod('iron', [x + j * 1.8, -.3, 20], [x + j * .6, 11, 20], .123);
        b.rod('iron', [x + j * 1.6, .8, 20], [x - j * .68, 10, 20], .087);
        for (let i = 0; i < 8; i++) b.disc('jade', x + j * 1.9, 20, 10.97 + .18 * i, .4, .4, .13, 9);
      }
      b.box('iron', x, 10.62, 20, 5.8, .36, .42);
    }
    for (const z of [1, 12]) for (let i = -6; i <= 6; i++)
      b.box('ice', i * 3.2, 11.4, z, 2.7, .33, .53);
  },
  kanoon(b) {
    b.sign(0, 0, 4.69, 10.51, 8.32);
    for (const k of both) for (let i = 0; i < 7; i++) {
      const h = 5.32 + 2 * cos(4.71 * i), x = k * (5.42 + i * 1.2);
      b.box(['jade', 'rose', 'gold', 'red', 'blue'][i % 5], x, .45, 10.46, 1.01, h, .91);
      for (const y of [1.03, h - .64]) b.box('bone', x, y, 10.93, .88, .18, .04);
    }
    b.ball('jade', 0, 9, -1, 7.92, 3.2, 7.39, 24);
  },
  martyrs(b) {
    b.sign(0, 0, 5.43, 10.36, 7.07);
    for (const k of both) {
      for (let j = 0; j < 5; j++) b.box('bone', k * (5.8 + 1.52 * j), -.45, 10.47, .44, 10.54, .69);
      b.rod('red', [0, 7.25, 10.3], [k * 1.51, 8.29, 10.3], .37, .31);
      b.rod('red', [k * 1.51, 8.29, 10.3], [k * 1.62, 9.84, 10.3], .31, .044);
    }
    b.rod('red', [0, 7.25, 10.3], [0, 9.94, 10.3], .48, .064);
    b.box('lamp', 0, 9.99, 10.3, 26, .12, .14);
  },
  malekTheater(b) {
    b.box('iron', 0, 5.31, 8.6, 21, .29, 4.12);
    for (let i = -6; i <= 6; i++) {
      const y = 4.49 + .34 * cos(i * PI / 3);
      b.rod('iron', [i * 1.54, 5.36, 10.37], [i * 1.54, y, 10.37], .023);
      b.ball(i % 3 ? 'lamp' : 'neon', i * 1.54, y, 10.37, .23, .42, .23);
      b.box('earth', i * 1.8, 6.05, 7.3, .92, 3.17, .49);
    }
    b.sign(0, 0, 6.76, 7.76, 7.46);
    for (const k of both) {
      b.art(k + 5, k * 8.51, .68, 7.4, 3.25, 3.97);
      for (let i = 0; i < 9; i++)
        b.disc('red', k * (5.16 - .11 * i), -3.64 + .14 * i, .08, .18, .18, 5.79, 7);
    }
  },
  nationalArts(b) {
    b.vault('honey', 0, 3.5, 4.08, 7, 2.98, 4.43, 7.6, 'tile');
    b.sign(0, 0, 5.32, 4.31, 6.67);
    b.box('tile', 0, 7.22, 4.16, 26.9, .34, .18);
    for (const k of both) {
      b.at(13.9 * k, 3, () => {
        for (let i = -2; i <= 2; i++) {
          b.box('tile', 4.87 * i, 1, .06, 3.8, 3.88, .18);
          b.art(5 + i, 4.87 * i, 1.44, .23, 2.21);
        }
      }, k * PI / 2);
      b.box('wheat', 8.47 * k, 7.84, -.32, 8, 1.3, 6.24);
      pitched(b, 8.47 * k, -.32, 9.1, 8.59, 6.56, 1.69, 'jade');
    }
  },
  calligraphy(b) {
    b.sign(0, 0, 4.09, 3.52, 5.91);
    b.box('tile', 0, 5.87, 3.32, 10.2, .4, .52);
    for (const k of both) {
      b.box('wood', 3.1 * k, -.29, 3.41, .32, 6.28, .3);
      // Paired tapering reed pens with cut nibs.
      b.rod('gold', [3.39 * k, .4, 3.94], [4.57 * k, 4.89, 3.94], .16, .095);
      b.rod('iron', [3.41 * k, .4, 3.94], [3.32 * k, .18, 3.94], .16, .022);
      b.disc('blue', k * 3.76, 4.19, .22, .39, .39, .36);
    }
  },
  famouri(b) {
    b.box('tile', 0, 6.66, 1.19, 14.19, .33, .24);
    b.box('wood', 0, 3.46, 1.54, 6.35, .29, 1.61);
    for (let i = -9; i <= 9; i++) b.box('wood', .31 * i, 3.71, 2.24, .061, .97, .076);
    b.box('wood', 0, 4.63, 2.24, 5.72, .097, .12);
    b.sign(0, 0, 3.59, 2.36, 4.37);
    b.panel('glass', 4, 5, 2, 0, 4.14, 1.09, 3.59, 2.44);
    b.arch('wheat', 0, 5.88, 1.19, 1.76, .71, .21, true, 4.2);
    b.vault('honey', 0, 1, 1.25, 5, 2, 3.36, 3.59, 'tile');
  },
  sepah(b) {
    b.box('ash', 0, 10.59, 15.58, 15, 1.74, 4);
    b.sign(0, 0, 10.73, 17.76, 7.3, 1.49);
    b.rod('copper', [0, 7.78, 14], [0, 7.78, 14.43], 2.22, 2.22, 36);
    b.rod('gold', [0, 7.78, 14.44], [0, 7.78, 14.58], 1.96, 1.96, 36);
    b.ball('copper', 0, 7.78, 14.5, 1.95, 1.95, .14, 32);
    for (let i = 0; i < 20; i++) {
      const a = i * PI / 10;
      b.ball('gold', 1.71 * cos(a), 7.78 + 1.71 * sin(a), 14.66, .113, .113, .088, 6);
      if (i % 2) b.rod('gold', [0, 7.78, 14.68], [1.32 * cos(a), 7.78 + 1.32 * sin(a), 14.68], .23, .074);
    }
    for (const k of both) b.box('copper', 13 * k, 6.33, 14.21, 15.82, .42, .36);
  },
};

function spray(parent, jets) {
  if (!jets.length) return;
  const g = new T.BufferGeometry();
  const drops = new T.BufferAttribute(new Float32Array(jets.length * 22 * 3), 3);
  g.setAttribute('position', drops);
  const m = new T.Points(g, new T.PointsMaterial({ size: .095, color: 0xb9f5ff }));
  parent.add(m);
  let init = true;
  return (x, z, time) => {
    m.visible = jets.some(([u, , v]) => (x - u) ** 2 + (z - v) ** 2 < 95 ** 2);
    if (!m.visible) return false;
    let i = 0;
    for (const [u, y, v] of jets) for (let j = 0; j < 22; j++) {
      const t = (j / 22 + time * .00092) % 1;
      drops.setXYZ(i++, u + .49 * t * sin(j * 2.39), y + 4.5 * t * (1 - t), v + .49 * t * cos(j * 2.39));
    }
    drops.needsUpdate = true;
    if (init) {
      g.computeBoundingSphere();
      g.boundingSphere.radius += 1.7;
      init = false;
    }
    return true;
  };
}

export function build(game) {
  let materials;
  const sites = courts.map(q => ({ q }));
  return (x, z, time) => {
    let animated = false;
    for (const entry of sites) {
      const { q } = entry, dx = x - q.x, dz = z - q.z;
      const distance = Math.hypot(dx, dz) - q.reach;
      if (distance > 285) {
        if (!entry.root) continue;
        entry.root.visible = false;
        if (distance > 730) {
          game.scene.remove(entry.root);
          entry.root.traverse(m => {
            m.geometry?.dispose();
            if (m.isPoints) m.material.dispose();
          });
          entry.root = entry.animate = null;
        }
        continue;
      }
      if (!entry.root) {
        const b = new Exhibition(q), root = new T.Group();
        for (const [type, ...args] of q.objects) b[type](...args);
        architecture[q.id](b);
        b.finish(root, materials ??= palette());
        entry.animate = spray(root, b.jets);
        entry.root = root;
        game.scene.add(root);
      }
      entry.root.visible = true;
      if (entry.animate?.(dx, dz, time)) animated = true;
    }
    return animated;
  };
}
