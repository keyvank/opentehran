// SAIPA Pride 131 SE (X100), LHD. See docs/destinations/cockpit-pride.md.
import * as T from '../vendor/three.module.min.js';
import { Forms, surfaces, mix, finish, canvas } from './pride-forms.js';
import { instruments, printing } from './pride-instruments.js';
import { steering } from './pride-steering.js';
import { dashboard } from './pride-dash.js';
import { consoleAndStick } from './pride-console.js';

function bonnet(b, p) {
  b.grid(p.white, 44, 9, (_, __, u, v) => {
    const x = mix(-382, 1106, u), t = 2 * u - 1;
    return [x, -263 - 95 * v - 23 * t ** 4 - 20 * v ** 6 + 6 * Math.sin(4 * u * Math.PI),
      -982 - 946 * v + 104 * t * t, 0.79 + 0.18 * v, u, v];
  });
  b.tube(p.well, [[-365, -226, -876], [-206, -227, -983], [362, -228, -1029],
    [882, -227, -986], [1084, -226, -876]], 11, 12);
  for (const x of [149, 774]) {
    b.tube(p.well, [[x + 98, -242, -986], [x + 11, -233, -1052], [x - 164, -226, -1075]], 6);
    b.disk(p.dark, x + 89, -245, -970, 16, 20);
    b.tube(p.dark, [[x - 400, -241, -1099], [x - 173, -233, -1077], [x + 74, -239, -1064]], 5);
    b.tube(p.well, [[x - 365, -236, -1096], [x - 183, -221, -1077], [x + 20, -235, -1067]], 4);
    for (const k of [-275, -183, -84]) b.pad(p.dark, x + k, -230, -1074, 17, 12, 14, 3);
  }
}

function door(b, p, x, s) {
  b.at(x, -245, 0, 0, -s * Math.PI / 2, 0, () => {
    b.pad(p.door, -118 * s, -317, 0, 1278, 661, 68, 61, 21, 0.87);
    b.pad(p.dark, -118 * s, 9, -17, 1293, 17, 24, 6, 4);
    b.pad(p.seam, -119 * s, 16, -24, 1291, 11, 13, 4);
    b.pad(p.lower, 75 * s, -351, 53, 668, 252, 68, 68, 14);
    b.pad(p.trim, -69 * s, -250, 58, 158, 95, 10, 46, 9);
    b.pad(p.well, -96 * s, -229, 75, 414, 26, 34, 8, 6);
    b.pad(p.well, -212 * s, -228, 70, 177, 24, 81, 12, 4);
    b.tube(p.well, [[-252 * s, -228, 64], [-290 * s, -218, 48], [-338 * s, -188, 1]], 11, 12);
    b.pad(p.well, 81 * s, -228, 67, 45, 28, 73, 8, 5);
    b.plane(p.shadow, -308 * s, -149, 2, 161, 98);
    b.pad(p.dark, -308 * s, -143, 13, 108, 68, 18, 19, 4);
    b.pad(p.seam, -308 * s, -143, 14, 94, 58, 4, 16, 2);
    b.pad(p.grip, -310 * s, -150, 21, 73, 14, 12, 6, 4);
    for (const v of s < 0 ? [18, 43] : [25]) {
      b.pad(p.satin, -196 * s, -216, v + 20, 54, 18, 25, 4, 3);
      b.pad(p.light, -196 * s, -206, v + 11, 8, 2, 10, 1, 0.6);
    }
    b.pad(p.trim, -434 * s, -446, 8, 332, 175, 20, 58, 5, 0.4);
    b.pad(p.lower, -438 * s, -509, 73, 362, 129, 83, 48, 12);
    b.pad(p.lower, 375 * s, 32, -6, 27, 47, 21, 5, 4);
    b.grid(p.well, 5, 12, (_, __, u, v) => [
      -s * (560 + 285 * u * v), 139 * (1 - v) + 16,
      7 + 4 * (1 - u) * (1 - v), 0.53 + 0.4 * u,
    ]);
    b.tube(p.dark, [[-560 * s, 14, 8], [-560 * s, 155, 11]], 4);
    b.tube(p.dark, [[-560 * s, 155, 11], [-845 * s, 16, 7]], 4);
    b.disk(p.well, -622 * s, 51, 18, 19, 33);
    b.disk(p.dark, -622 * s, 51, 52, 10, 40);
    for (let i = 0; i < 4; i++) b.disk(p.satin, -622 * s, 51, 15 + i * 6, 16 - i, 4);
  });
}

function pillar(b, p, s) {
  // Inclined padded A pillar with black ceramic windshield border, fine
  // rubber trim on both sides, then the outer painted door frame.
  const rail = (paint, profile) => b.grid(paint, profile.length - 1, 14, (i, _, u, t) => {
    const [dx, dz, light] = profile[i];
    return [362 + s * (mix(731, 645, t) + dx), mix(-284, 218, t),
      mix(-952, -288, t) + dz, light * (0.52 + Math.sin(t * Math.PI) * 0.45), u, t * 9];
  });
  rail(p.well, [[-48, -9, 0.83], [-20, -9, 0.67], [0, -7, 0.41], [15, 2, 1], [29, 66, 0.38]]);
  rail(p.liner, [[-30, -1, 0.55], [-31, 8, 0.83], [-29, 17, 1], [-19, 31, 1],
    [0, 51, 0.98], [10, 56, 0.79], [15, 56, 0.48], [16, 50, 0.36]]);
  rail(p.well, [[15, 55, 0.47], [19, 64, 0.94], [28, 70, 0.94], [39, 72, 0.46]]);
  rail(p.trim, [[29, 66, 0.95], [37, 81, 0.67], [45, 89, 0.71], [56, 93, 0.46]]);
  b.tube(p.dark, [[362 + s * 777, -248, -822], [362 + s * 695, 143, -266],
    [362 + s * 693, 188, -184], [362 + s * 693, 188, 622]], 11, 10);
  b.tube(p.liner, [[362 + s * 656, 192, -278], [362 + s * 672, 206, -65],
    [362 + s * 673, 194, 611]], 36, 16);
}

function mirrors(b, p, root) {
  // The integrator can replace the neutral glass with the rear camera feed.
  const glass = canvas(256, 96, c => {
    const g = c.createLinearGradient(0, 0, 0, 96);
    for (const [t, col] of [[0, '#58616c'], [0.34, '#b7ccde'], [0.51, '#d6d6d5'],
      [0.53, '#80858a'], [0.66, '#656262'], [1, '#434348']]) g.addColorStop(t, col);
    c.fillStyle = g; c.fillRect(0, 0, 256, 96);
  });
  const sideGlass = finish(new T.MeshStandardMaterial({ color: 0xb5c6ce, roughness: 0.085, metalness: 0.92 }));
  for (const s of [-1, 1]) {
    const z = -583;
    b.tube(p.well, [[362 + s * 772, -222, -625], [362 + s * 821, -193, z - 58],
      [362 + s * 854, -168, z - 60]], 22);
    b.at(362 + s * 886, -138, z, s < 0 ? -0.123 : -0.07, s < 0 ? 0.36 : -0.58, 0, () => {
      b.pad(p.dark, 0, 0, 0, 194, 127, 69, 28, 8);
      b.pad(p.well, 0, 0, 1, 179, 110, 8, 18);
      b.pad(sideGlass, 0, 0, 2, 170, 100, 2, 14, 0.8);
    });
  }
  const mirror = new T.Mesh(new T.PlaneGeometry(231, 66),
    new T.MeshBasicMaterial({ map: glass, color: 0xb9c0c5 }));
  mirror.position.set(355, 132, -534);
  mirror.rotation.set(0.083, -0.29, -0.023);
  root.add(mirror);
  b.at(...mirror.position.toArray(), 0.083, -0.29, -0.023, () => {
    b.pad(p.well, 0, 0, -1, 251, 84, 36, 18, 6);
    b.surround(p.dark, 0, 0, 0, [
      [248, 82, -4, 15], [245, 80, 2, 14], [240, 76, 4, 12],
      [230, 65, 4, 10], [226, 62, 3, 9], [226, 62, -1, 9],
    ]);
    b.pad(p.dark, 0, -43, -4, 36, 13, 23, 4);
  });
  b.tube(p.well, [[358, 136, -552], [358, 194, -567], [358, 219, -442], [358, 206, -361]], 14, 14);
  return mirror;
}

function interior(b, p) {
  for (const s of [-1, 1]) {
    pillar(b, p, s);
    b.chart = 'door';
    door(b, p, 362 + s * 750, s);
    b.chart = 'neutral';
    b.at(362 + s * 362, 210, -205, -1.38, 0, 0, () => {
      b.pad(p.trim, 0, 0, 0, 439, 176, 21, 26, 6);
      b.pad(p.liner, 0, 0, 10, 431, 168, 22, 24, 8, 0.83);
    });
  }
  b.at(362, 253, 127, Math.PI / 2, 0, 0, () => {
    b.pad(p.liner, 0, 0, 0, 1446, 987, 80, 106, 28, 0.76);
    b.pad(p.liner, 0, -440, 56, 1400, 144, 74, 56, 28, 0.68);
  });
  b.tube(p.well, [[-289, 186, -303], [32, 192, -374], [362, 193, -384],
    [700, 192, -374], [1013, 186, -303]], 12);
  b.chart = 'dash';
  b.pad(p.carpet, 362, -723, -769, 1496, 558, 227, 29);
  for (const s of [-1, 1]) b.at(362 + s * 770, -612, -146, 0, -s * Math.PI / 2, 0, () => {
    b.pad(p.carpet, 0, 0, 0, 1455, 697, 116, 22);
  });
  b.at(362, -916, -171, -Math.PI / 2, 0, 0, () => {
    b.pad(p.carpet, 0, 0, 0, 1510, 1248, 85, 49);
    for (const x of [-362, 362]) {
      b.pad(p.felt, x, 203, 9, 533, 794, 14, 32, 4);
      b.plane(p.shadow, x, 466, 10, 738, 571);
    }
  });
  for (const x of [-124, 3, 137]) {
    b.tube(p.steel, [[x + 31, -579, -768], [x, -778, -655]], 10);
    b.at(x, -797, -638, -0.4, 0, 0, () => {
      b.pad(p.well, 0, 0, 0, x < 100 ? 64 : 43, x < 100 ? 79 : 111, 21, 7, 4);
      for (let i = -3; i <= 3; i++) b.pad(p.dark, 0, i * 9, 3, 39, 4, 7, 1);
    });
  }
}

export function cockpit() {
  const root = new T.Group(), b = new Forms(), p = surfaces(), print = printing();
  root.name = 'Pride 131 SE';
  root.scale.setScalar(0.001);
  b.chart = 'neutral';
  bonnet(b, p);
  const mirror = mirrors(b, p, root);
  interior(b, p);
  dashboard(b, p, print);
  const gauges = instruments(root, p);
  const wheel = steering(root, b, p, print);
  const shift = consoleAndStick(root, b, p, print);
  root.add(b.finish());
  function update({ speed = 0, rpm = 0, gear = 0, steer = 0, brake = false, sky = 'day', time = 0 }) {
    const night = sky === 'night' ? 1 : sky === 'sunset' ? 0.42 : 0;
    wheel.rotation.z = -14 * steer;
    shift(gear);
    gauges(speed, rpm, brake, night);
    print.update(time, sky, night);
  }
  update({});
  return { root, update, mirror };
}
