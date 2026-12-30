import { Forms } from './pride-forms.js';

function radio(b, p, print) {
  b.pad(p.seam, 0, 0, 0, 211, 61, 8, 6);
  b.pad(p.grip, 0, 0, 3, 201, 53, 10, 4, 2);
  b.pad(p.well, 10, 18, 5, 147, 6, 3, 2);
  b.pad(p.seam, 10, 18, 6, 131, 3, 3, 1);
  b.pad(p.steel, 13, -2, 5, 106, 28, 4, 2);
  print(b, 'radio', 13, -2, 5.3, 103, 26);
  for (let i = 0; i < 6; i++)
    b.pad(p.satin, i * 18 - 32, -21, 6, 16, 7, 4, 1, 0.6);
  print(b, 'keys', 13, -21, 6.2, 108, 8);
  for (let i = 0; i < 3; i++)
    b.pad(p.satin, -89, -12 + i * 13, 6, 12, 9, 4, 1);
  b.disk(p.well, -63, -3, 9, 19, 9);
  b.disk(p.silver, -63, -3, 20, 15, 16, 2);
  b.disk(p.grip, -63, -3, 21, 12, 3, 1.8);
  b.pad(p.steel, 83, 4, 6, 11, 23, 4, 2);
  b.pad(p.seam, 83, 4, 7, 8, 19, 3, 1);
  b.pad(p.red, 83, -17, 7, 16, 9, 3, 2);
}

function controls(b, p, print) {
  b.at(362, -475, -617, -0.07, 0, 0, () => {
    b.pad(p.trim, 0, 8, -15, 276, 269, 149, 18, 8, 0.75);
    b.pad(p.well, 0, 0, 0, 257, 251, 36, 11, 6);
    b.pad(p.dark, 0, 1, 1, 244, 241, 6, 7, 2);
    b.pad(p.steel, -22, 88, 3, 170, 45, 4, 4);
    b.pad(p.seam, -22, 88, 4, 164, 40, 4, 4);
    b.pad(p.well, 86, 88, 3, 43, 45, 5, 4);
    b.pad(p.grip, 86, 88, 9, 29, 15, 8, 7, 4);
    print(b, 'ac', 86, 88, 9.5, 20, 10);
    b.at(0, 31, 4, 0, 0, 0, () => radio(b, p, print));
    print(b, 'climate', 0, -55, 1.5, 239, 100);
    for (let i = -1; i <= 1; i++) {
      b.at(i * 66, -45, 0, 0, 0, [-0.35, -0.83, 0.1][i + 1], () => {
        b.disk(p.well, 0, 0, 7, 22, 5, 2);
        b.disk(p.dark, 0, 0, 15, 19, 12, 3);
        b.pad(p.steel, 0, 0, 22, 36, 16, 12, 7, 4);
        b.pad(p.satin, 0, 0, 24, 35, 12, 8, 6, 2);
        b.pad(p.light, -13, 0, 24.3, 6, 2, 1, 0.8, 0.4);
      });
    }
    b.pad(p.seam, 0, -96, 3, 110, 12, 4, 5);
    b.pad(p.grip, -36, -96, 19, 25, 16, 17, 5, 3);
    b.pad(p.light, -36, -96, 19.2, 2, 9, 1);
  });
}

export function consoleAndStick(root, b, p, print) {
  controls(b, p, print);
  b.at(362, -744, -317, -Math.PI / 2, 0, 0, () => {
    b.pad(p.lower, 0, 0, 0, 205, 689, 183, 41, 12, 0.8);
    b.pad(p.trim, 0, 241, 2, 169, 113, 15, 4);
    b.pad(p.carpet, 0, 242, 3, 162, 107, 9, 4);
    for (const x of [-43, 43]) {
      b.turn(p.trim, x, 118, 0, [[44, 1], [41, 3], [37, 2], [33, 1]]);
      b.disk(p.felt, x, 118, 1.7, 37, 3);
    }
    b.pad(p.well, 0, -29, 7, 143, 166, 15, 26, 6);
    b.pad(p.grip, 0, -29, 9, 131, 151, 6, 24);
  });
  for (const s of [-1, 1])
    b.pad(p.lower, 362 + 91 * s, -680, -525, 24, 199, 144, 7, 4);
  b.pad(p.lower, 362, -660, -637, 188, 130, 76, 11, 5);
  b.disk(p.steel, 415, -663, -630, 21, 21);
  b.disk(p.well, 415, -663, -619, 17, 21);
  const stick = new Forms();
  stick.at(0, 0, 0, -Math.PI / 2, 0, 0, () => {
    stick.turn(p.grip, 0, 0, 0, [
      [57, -22], [56, 9], [42, 18], [38, 42], [29, 49], [32, 63],
      [24, 82], [17, 112], [12, 119], [11, 161],
    ]);
    stick.turn(p.dark, 0, 0, 132, [
      [13, 0], [17, 12], [25, 25], [30, 39], [29, 52], [23, 62], [16, 66], [0, 66],
    ]);
    stick.disk(p.steel, 0, 0, 199, 18, 7);
    print(stick, 'gear', 0, 0, 199.4, 28, 28);
  });
  const lever = stick.finish();
  lever.position.set(362, -739, -288);
  root.add(lever);
  return gear => {
    lever.rotation.z = gear === 0 ? 0 : gear <= 2 && gear > 0 ? 0.18 : gear > 4 || gear < 0 ? -0.18 : 0;
    lever.rotation.x = gear === 0 ? 0 : gear % 2 === 1 ? -0.19 : 0.2;
  };
}
