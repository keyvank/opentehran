import { paint, dark, rubber, plastic, enamel, glass, stop } from './motor-pool.js';
import { signs, mix, bow, corner, inset, rounded, gap } from './car-body-shapes.js';

export function cabin(car) {
  const { b, W, H, detail, truck, pride, hatch, samand, width, taxi, cabin: [a, f, r, d],
    heights: [, front, rear], split, cut } = car;
  const roofW = W - (truck ? 0.091 : hatch ? 0.209 : pride ? 0.175 : 0.19);
  const arch = truck ? 0.014 : hatch ? 0.064 : samand ? 0.06 : pride ? 0.028 : 0.042;
  const roll = truck ? 0.032 : hatch ? 0.057 : 0.047;
  const curve = truck ? 0.019 : hatch ? 0.084 : pride ? 0.037 : 0.071;
  const frontZ = (v) => mix(a, f, v) - curve * bow(v);
  const rearZ = (v) => mix(d, r, v) + bow(v) * (truck ? 0.009 : curve * (hatch ? 1.14 : 0.92));
  // A rounded roof shoulder and a slightly bowed door glass, rather than a
  // straight extrusion. Screens and roof share both longitudinal boundaries.
  const wall = (s, u, v, out = 0) => {
    const z = mix(frontZ(v), rearZ(v), u);
    const waist = mix(front, rear, u);
    const x = mix(width(mix(a, d, u), waist), roofW, v) +
      (truck ? 0.017 : 0.033) * bow(v) + 0.019 * v * (1 - v ** 9);
    const y = mix(waist, H - roll - arch * (1 - bow(u)), v);
    return [s * (x + out), y, z];
  };
  const sidePoint = (s, z, v, out) => wall(s, (z - frontZ(v)) / (rearZ(v) - frontZ(v)), v, out);
  const roof = (u, t, out = 0) => {
    const [x, y, z] = wall(1, t, 1);
    return [x * u, y + roll * (1 - u * u) + out,
      z + (2 * t - 1) * (1 - u * u) * (truck ? 0.011 : 0.045)];
  };
  const screen = (e, u, v, out = 0) => {
    const [x, y, z] = wall(1, e === 1 ? 1 : 0, v);
    const crown = mix(truck ? 0.021 : hatch ? 0.049 : 0.036, roll, v);
    const span = (truck ? 0.017 - 0.006 * v : 0.064 - 0.019 * v) + (truck ? 0.016 : 0.038) * bow(v);
    return [x * u, y + crown * (1 - u * u) + out * 0.65, z + e * (out + span * (1 - u * u))];
  };
  const cols = detail ? 14 : 6, rows = detail ? 8 : 3;
  b.patch(paint, cols, rows, (u, v) => roof(2 * u - 1, v));
  for (const s of signs) {
    b.patch(paint, cols, rows, (u, v) => screen(s, 2 * u - 1, v));
    const back = s === 1, lorry = truck && back;
    const low = lorry ? 0.19 : back && hatch ? 0.128 : 0.012, high = lorry ? 0.891 : 0.975;
    const span = lorry ? 0.817 : hatch && back ? 0.929 : back ? 0.902 : 0.949;
    const glazing = (u, v, out) => {
      const recede = (hatch ? 0.085 : 0.052) * corner(Math.min(v, 1 - v) / 0.103);
      return screen(s, s * (u * 2 - 1) * (span - recede), mix(low, high, v), 0.005 + out);
    };
    inset(b, glazing, cols, rows, glass, back ? 'back' : 'screen', detail && rubber, 0.006, 0.012, 0.026);
    if (detail) {
      const wipe = (x0, x1, h, slope) => {
        b.patch(rubber, 8, 1, (u, v) => screen(s, mix(x0, x1, u), h + slope * u + 0.015 * v, 0.02));
        b.patch(plastic, 5, 1, (u, v) => screen(s, mix(x0, x1, u * 0.55), mix(h - 0.076, h + 0.55 * slope, u) + 0.021 * v, 0.023));
      };
      if (!back) {
        wipe(-0.818, -0.024, 0.108, 0.023);
        wipe(-0.044, 0.734, 0.108, 0.043);
      } else if (!truck) {
        if (hatch) wipe(-0.08, 0.69, 0.265, 0.029);
        const centre = hatch ? 0.886 : 0.103;
        inset(b, (u, v, out) => screen(s, 0.227 * (2 * u - 1) * (hatch ? 1 : 1 - 0.176 * v),
          centre + 0.063 * v, 0.017 + out), 6, 2, stop, 'tail', dark, 0.003, 0.055, 0.219);
      }
      if (hatch && back) {
        // Rolled upper lip over the hatch glass.
        b.patch(paint, cols, 3, (u, v) => {
          const [x, y, z] = roof((u * 2 - 1) * 0.959, 1);
          return [x, y + 0.022 * bow(v), z + 0.119 * v];
        });
        b.patch(plastic, cols, 1, (u, v) => {
          const [x, y, z] = roof((u * 2 - 1) * 0.959, 1);
          return [x, y - 0.017 * (1 - v), z + 0.119];
        });
      }
      b.patch(gap, 1, rows, (u, v) => roof(s * (0.945 + 0.014 * u), v, 0.003));
      b.patch(paint, 1, rows, (u, v) => roof(s * (0.96 + 0.024 * u), v, 0.008 - 0.005 * u));
    }
    b.patch(paint, detail ? 10 : 4, rows, (u, v) => wall(s, u, v));
    const pane = (left, right, bottom, top, radius, fixed = false) => {
      const sample = (u, v, out) => {
        const t = mix(bottom, top, v);
        const inset = radius * (corner((1 - v) * 3.5) + 0.43 * corner(v * 6));
        const z = mix(left(t) + inset, right(t) - inset, s > 0 ? 1 - u : u);
        return sidePoint(s, z, t, (detail ? 0.005 : 0.013) + out);
      };
      inset(b, sample, detail ? (fixed ? 3 : 6) : 2, rows, glass, 'window',
        detail && rubber, 0.006, fixed ? 0.076 : 0.019, 0.031);
    };
    const bPost = (v) => split + (hatch ? 0.096 : 0.044) * v;
    const quarter = (v) => cut - (pride ? 0.314 : hatch ? 0.123 : 0.295) * v + (hatch || samand ? 0.062 : 0.016) * bow(v);
    const hi = truck ? 0.881 : hatch ? 0.924 : 0.911;
    if (truck) {
      pane((t) => frontZ(t) + 0.068, (t) => rearZ(t) - 0.134, 0.037, hi, 0.053);
    } else {
      if (!pride)
        b.patch(rubber, 1, rows, (u, v) => sidePoint(s,
          bPost(hi * v) + (u - 0.5) * (0.128 + 0.169 * v ** 8), hi * v, 0.008));
      pane((v) => frontZ(v) + 0.054, (v) => bPost(v) - (pride ? 0.029 : 0.051), 0.016, hi, hatch ? 0.088 : 0.038);
      pane((v) => bPost(v) + (pride ? 0.029 : 0.047), (v) => quarter(v) - 0.032,
        0.016, hi, hatch ? 0.107 : samand ? 0.079 : 0.032);
      if (pride)
        pane((v) => quarter(v) + 0.009, (v) => rearZ(v) - 0.116, 0.014, 0.899, 0.022, true);
      if (detail) {
        b.patch(gap, 1, rows, (u, v) => sidePoint(s, bPost(v) + 0.005 * u, v * 0.968, 0.012));
        b.patch(gap, 1, rows, (u, v) => sidePoint(s, quarter(v) + 0.005 * u, v * 0.96, 0.01));
        if (!hatch) {
          const mullion = (v) => mix(cut - (pride ? 0.241 : 0.263), cut - (pride ? 0.403 : 0.41), v);
          b.patch(plastic, 1, rows, (u, v) => sidePoint(s, mullion(v) + u * 0.026, v * hi, 0.019));
        }
        b.patch(plastic, 9, 1, (u, v) => sidePoint(s, mix(a + 0.056, cut - 0.024, u), v * 0.027, 0.013));
      }
    }
    if (detail) {
      b.patch(plastic, 2, 4, (u, v) => sidePoint(s,
        mix(frontZ(v * 0.346) + 0.028, a + 0.272, u), v * 0.346, 0.021));
    }
    mirror(car, s, a + (truck ? 0.161 : 0.236), front + 0.096);
  }
  if (detail && !truck) {
    const [x, y, z] = roof(0, hatch ? 0.05 : 0.154);
    b.box(plastic, x, y + 0.011, z, 0.039, 0.023, 0.055);
    b.patch(rubber, 5, 1, (u, v) => [0.005 * Math.cos(u * 2 * Math.PI),
      y + 0.013 + v * (hatch ? 0.22 : 0.114),
      z + (hatch ? 0.441 : 0.167) * v + 0.006 * Math.sin(u * 2 * Math.PI)]);
  }
  if (taxi) {
    b.box(plastic, 0, H, 0.025, 0.46, 0.046, 0.2);
    b.box([0xffcd28, 0, 0.33, 0.32, 0], 0, H + 0.072, 0.025, 0.428, 0.119, 0.176);
    for (const s of signs) {
      const z = 0.025 + s * 0.09;
      b.quad(enamel, [-s * 0.21, H + 0.019, z], [s * 0.21, H + 0.019, z],
        [s * 0.21, H + 0.126, z], [-s * 0.21, H + 0.126, z], 'taxi');
    }
  }
}

function mirror({ b, W, detail, truck }, s, z, y) {
  const x = W + 0.079, h = truck ? 0.131 : 0.066, w = truck ? 0.081 : 0.111;
  b.box(plastic, s * (W - 0.018), y - 0.039, z - 0.027, 0.157, 0.044, 0.072);
  if (!detail) {
    b.box(plastic, s * x, y, z, w * 2, h * 2, 0.103);
    return;
  }
  const surface = (dx, dy, out) => [s * (x + dx), y + dy + dx * 0.049, z + dx * 0.304 + out];
  const frame = rounded(surface, -w, w, -h, h, truck ? 0.037 : 0.048, 0.029);
  inset(b, frame, 4, 6, [0xabb9c5, 0, 0.13, 0.27, 0], undefined, rubber, 0.009, 0.055, 0.092);
  // Loft the whole perimeter as one skin to smooth the cap over all four
  // corners. The open face remains flat, inside its rubber bead.
  const loop = [];
  for (let i = 0; i < 6; i++) loop.push([1, i / 6]);
  for (let i = 0; i < 4; i++) loop.push([1 - i / 4, 1]);
  for (let i = 0; i < 6; i++) loop.push([0, 1 - i / 6]);
  for (let i = 0; i <= 4; i++) loop.push([i / 4, 0]);
  b.patch(plastic, loop.length - 1, 5, (_, t, i) => {
    const [u, v] = loop[i], k = Math.cos(t * Math.PI / 2);
    const p = frame(u, v, 0), centre = surface(0, 0, 0.029);
    return [mix(centre[0], p[0], k), mix(centre[1], p[1], k),
      mix(centre[2], p[2], k) - 0.119 * Math.sin(t * Math.PI / 2)];
  });
}
