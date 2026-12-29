import { beam, plaque } from './architecture.js';
import { photo } from './tajrish-materials.js';
import { square } from './tajrish-plan.js';

// The island has a low iron fence with alternating curved X panels. Its
// relief faces Shahrdari and Valiasr; leave the central sight line open.
export function island(b) {
  const [x, z] = square;
  for (let i = 0; i < 80; i++) {
    const p = (t, h, r = 0.948) => {
      const a = ((i + t) * Math.PI) / 40;
      return [x + 35 * r * Math.cos(a), h, z + 19 * r * Math.sin(a)];
    };
    for (let n = 0; n < 2; n++) {
      const a = n / 2;
      for (const dir of [-1, 1]) {
        let last = p(a + (dir > 0 ? 0 : 0.5), 0.38);
        for (let j = 1; j <= 4; j++) {
          const v = j / 4,
            u = 0.25 + dir * (v - 0.5) * 0.45;
          const next = p(a + u, 0.38 + v * 0.54);
          beam(b, 'tajFrame', last, next, 0.033, 0.039);
          last = next;
        }
      }
    }
    beam(b, 'tajFrame', p(0, 0.37), p(1, 0.37), 0.055);
    beam(b, 'tajFrame', p(0, 0.95), p(1, 0.95), 0.066);
    if (i % 2 === 0) {
      const [u, , v] = p(0, 0);
      b.box('tajFrame', u, 0.3, v, 0.073, 0.77, 0.073);
      b.box('bronze', u, 1.05, v, 0.106, 0.08, 0.106);
    }
    for (let j = 0; j < 3; j++) {
      const [u, , v] = p(j * 0.31, 0, 0.57 + 0.045 * Math.sin(i + j));
      b.tree(u, v, 0.77 + 0.15 * Math.sin(i * 31 + j), 'hedge', 0.3);
    }
  }
  // Chunky stepped stone returns behind the glazed bird-and-tree relief.
  for (const s of [-1, 1]) {
    for (let i = 0; i < 6; i++)
      b.box(
        'tajslab',
        x + s * (3 + 0.09 * Math.sin(i * 51)),
        0.72 + i * 0.91,
        z,
        0.84,
        0.89,
        2.14 + 0.22 * Math.sin(i),
      );
    b.box('tajslab', x, 0.52, z + 1.49 * s, 8.75, 0.22, 0.66);
    b.box('bronze', x, 6.32, z + 1.08 * s, 5.49, 0.12, 0.17);
    for (const k of [-2, 0, 2]) {
      b.box('iron', x + k, 0.35, z + 2.56 * s, 0.47, 0.21, 0.33);
      b.box('goldLight', x + k, 0.56, z + 2.56 * s, 0.42, 0.043, 0.23);
    }
  }
}

function lightPole(b, x, z) {
  b.box('iron', x, 0, z, 0.34, 1.2, 0.34);
  b.box('metal', x, 0.7, z, 0.165, 9.3, 0.165);
  for (const s of [-1, 1]) {
    let a = [x, 8.41, z];
    for (let i = 1; i <= 8; i++) {
      const u = i / 8;
      const c = [x + s * u * 2.35, 8.41 + 1.98 * Math.sin(u * 1.72), z];
      beam(b, 'metal', a, c, 0.101);
      a = c;
    }
    b.box('iron', a[0], 10.21, z, 0.81, 0.21, 0.41);
    b.box('light', a[0], 10.18, z, 0.73, 0.05, 0.39);
    b.floor('lampPool', a[0], z, 17, 17, 0.22);
  }
}
export function streetDetails(root, b, lanes) {
  island(b);
  for (const [x, z] of [
    [2555, -11882],
    [2589, -11906],
    [2644, -11899],
    [2659, -11855],
    [2626, -11834],
    [2566, -11834],
    [2686, -11840],
    [2841, -11774],
    [2982, -11673],
  ])
    lightPole(b, x, z);
  // Northern approach, facing the foothills. Wall-mounted AC units,
  // projecting blinds, rooftop frames, downpipes and Persian shop fascias.
  for (const [x, z, w, n, fa, en] of [
    [2551, -11922, 23, 4, 'داروخانه تجریش', 'PHARMACY'],
    [2576, -11919, 20, 6, 'پاساژ شمیران', 'SHEMIRAN'],
    [2634, -11923, 17, 5, 'کفش ملی', 'MELLI'],
    [2652, -11923, 15, 4, 'بانک صادرات ایران', 'BANK SADERAT'],
    [2672, -11923, 21, 3, 'کتابفروشی', 'BOOKS'],
  ]) {
    const h = 4 + n * 3.23;
    b.box('tajbrick', x, 0, z - 8, w, h, 16);
    const count = Math.floor(w / 3.5);
    for (let j = 0; j < n; j++) {
      const y = 4 + j * 3.23;
      b.box('tajslab', x, y, z + 0.27, w + 0.47, 0.56, 0.81);
      b.box('limestone', x, y + 0.55, z + 0.44, w + 0.72, 0.11, 0.73);
      for (let i = 0; i < count; i++) {
        const u = x + w * ((i + 0.5) / count - 0.5),
          width = w / count - 0.55;
        b.box('tajGlass', u, y + 0.8, z + 0.11, width, 1.96, 0.21);
        for (const k of [-1, 0, 1])
          b.box('chrome', u + width * k * 0.494, y + 0.8, z + 0.26, 0.068, 1.98, 0.11);
        b.box('chrome', u, y + 2.26, z + 0.26, width, 0.068, 0.12);
        if ((i * 3 + j) % 5 === 0) {
          b.box('ivory', u + 0.7, y + 0.52, z + 0.69, 0.96, 0.57, 0.45);
          for (let a = 0; a < 8; a++)
            b.box('metal', u + 0.78, y + 0.58 + a * 0.056, z + 0.93, 0.69, 0.016, 0.03);
          b.box('iron', u + 0.31, y + 0.31, z + 0.64, 0.06, 0.24, 0.31);
        }
      }
    }
    for (const s of [-1, 1]) {
      b.box('limestone', x + s * (w / 2 - 0.18), 0, z + 0.31, 0.39, h + 0.5, 0.51);
      b.box('metal', x + s * (w / 2 - 0.62), 0, z + 0.48, 0.093, h + 0.58, 0.11);
      b.box('iron', x + s * (w / 2 - 0.5), h, z, 0.135, 2.91, 0.16);
      b.tree(x + w * 0.39 * s, z + 6.46, 7 + (n % 3));
    }
    b.box('tajslab', x, h, z - 6, w + 0.6, 0.41, 14);
    b.box('metal', x, h + 0.74, z + 0.21, w - 0.51, 2.5, 0.31);
    const colors = ['#882225', '#25604d', '#1b4264', '#e7b626'];
    plaque(
      root,
      x,
      h + 2,
      z + 0.43,
      w - 0.7,
      2.35,
      fa,
      en,
      colors[n % 4],
      n % 4 === 3 ? '#1f252e' : '#ffedd4',
    );
    for (let i = 0; i < 3; i++) {
      const u = x + w * (i / 3 - 0.5),
        a = u + w / 3;
      photo(
        b,
        (i + n) % 8,
        [u, 0.2, z + 0.47],
        [a, 0.2, z + 0.47],
        [a, 3.2, z + 0.47],
        [u, 3.2, z + 0.47],
      );
      b.box('iron', u, 0.13, z + 0.52, 0.16, 3.48, 0.21);
      b.box('tajGlass', (u + a) / 2, 3.24, z + 0.53, a - u, 0.92, 0.4);
      b.quad(
        i % 2 ? 'canopy' : 'rail',
        [u, 3.19, z + 0.76],
        [a, 3.19, z + 0.76],
        [a, 2.71, z + 2.16],
        [u, 2.71, z + 2.16],
      );
      b.box('light', (u + a) / 2, 2.63, z + 2.1, a - u - 0.36, 0.062, 0.1);
    }
    b.floor('tajpavers', x, z + 4, w + 0.7, 8, 0.159, 3.45);
    lanes.push([x - w * 0.44, z + 3.47, x + w * 0.44, z + 3.47, 0.175]);
  }
  // Taxi queue, shelter advertising, curb drainage and ticket machines.
  for (let i = 0; i < 15; i++) {
    const x = 2561 + 4.4 * i;
    b.box('metal', x, 0.15, -11832.77, 0.106, 0.77, 0.12);
    b.box('yellow', x, 0.71, -11832.77, 0.118, 0.104, 0.127);
    b.box('iron', x, 0.08, -11833.66, 1.65, 0.029, 0.52);
    for (let k = 0; k < 12; k++)
      b.box('metal', x - 0.75 + k * 0.135, 0.1, -11833.66, 0.047, 0.046, 0.53);
    if (i % 4 === 0) {
      b.box('rail', x, 0.18, -11826, 1.06, 1.12, 0.62);
      b.box('iron', x, 1.3, -11826, 1.13, 0.14, 0.68);
      b.box('tajGlass', x, 1.49, -11826, 3.25, 1.44, 0.076);
    }
  }
  for (let j = 0; j < 4; j++) {
    const x = 2571 + j * 15;
    b.box('metal', x, 0.1, -11829, 0.09, 3.41, 0.11);
    b.box('iron', x, 3.04, -11829, 4.35, 0.96, 0.16);
    plaque(
      root,
      x,
      3.53,
      -11829.09,
      4.24,
      0.86,
      ['ونک', 'دربند', 'ولنجک', 'انقلاب'][j],
      ['VANAK', 'DARBAND', 'VELENJAK', 'ENGHELAB'][j],
      '#e8b426',
      '#19191d',
      Math.PI,
    );
  }
  for (let j = 0; j < 8; j++) {
    const x = 2557 + j * 8.46;
    lanes.push([x, -11830.1, x + 6, -11830.1, 0.19]);
  }
}
