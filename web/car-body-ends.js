import { paint, dark, rubber, plastic, chrome, enamel, lens, stop } from './motor-pool.js';
import { signs, mix, sat, bow, corner, profile, inset, rounded, seam, disk, gap, satin, bright } from './car-body-shapes.js';

const smoked = [0x65595b, 0, 0.19, 0.38, 0];
const ruby = [0x740513, 0, 0.24, 0.18, 0];
const amber = [0xed831d, 0, 0.25, 0.17, 0];
const blue = [0x468bbc, 0, 0.22, 0.42, 0];
const graphite = [0x44464a, 0, 0.49, 0.12, 0];
const reflector = [0xc1c4c6, 0, 0.18, 0.38, 0];

// Panels.patch passes grid indices as its last two arguments. Decals have
// a fixed stand-off, whereas inset() supplies the distance along its bevel.
function decal(...args) {
  const point = rounded(...args);
  return (u, v) => point(u, v, 0);
}

export function fittings(car, end) {
  const { b, detail, truck, pride, hatch, samand, taxi } = car;
  const { e, face, back, plateY } = end;
  const bumper = fascia(car, end);
  if (back) tail(car, end, bumper);
  else nose(car, end, bumper);
  const onBody = back && (pride || hatch || samand);
  const y = onBody ? plateY : truck ? 0.422 : hatch ? 0.258 : pride ? 0.438 : 0.412;
  const mount = onBody ? face : bumper;
  const stand = onBody ? 0.009 : hatch || (back && !truck) ? 0.036 : 0.014;
  const z = mount(0, y, stand)[2];
  // Keep the registration UVs upright and in the original atlas cells.
  const point = (u, v, out) => {
    const h = y + (v - 0.5) * 0.124;
    return [e * 0.536 * (u - 0.5), h, z + e * (out - (h - y) * 0.077)];
  };
  inset(b, point, 1, 1, enamel, taxi ? 'plate16' : 'plate0', detail && plastic, 0.006, 0.014, 0.041);
  if (detail && !onBody) b.box(rubber, 0, y, z - e * 0.02, 0.529, 0.112, 0.029);
  if (detail && back && !truck) {
    // Rolled tip and dark bore.
    const x = hatch ? -0.551 : -0.497, r = hatch ? 0.049 : 0.036, h = pride ? 0.207 : 0.168;
    const section = [[0.81, -0.232], [1, -0.054], [0.83, -0.051], [0.81, -0.126]];
    for (let j = 0; j < 3; j++) {
      b.patch(j === 2 ? dark : chrome, 14, 1, (u, v) => {
        const [scale, dz] = section[j + v];
        return [x + r * scale * Math.cos(u * 2 * Math.PI),
          h + r * scale * Math.sin(u * 2 * Math.PI), car.L + dz];
      });
    }
    disk(b, (x, y) => [x, y, car.L - 0.11], dark, x, h, r, r, 0);
  }
}

// Each cover has its own mould section. Narrow top edge rolls into the
// shoulder, broad rub face, lower return tucked under the car.
function fascia({ b, detail, truck, hatch, pride, samand, sill }, end) {
  const { arc, end: limit, wrap, across, back } = end;
  const section = truck
    ? [[0.337, 0.002], [0.343, 0.057], [0.36, 0.072], [0.476, 0.072], [0.493, 0.058], [0.501, 0.001]]
    : pride && back
      ? [[0.247, -0.024], [0.25, 0.01], [0.266, 0.034], [0.289, 0.055], [0.309, 0.057],
        [0.325, 0.048], [0.368, 0.067], [0.434, 0.081], [0.493, 0.088],
        [0.517, 0.083], [0.54, 0.064], [0.559, 0.029], [0.566, -0.003]]
      : pride
      ? [[sill - 0.001, -0.018], [0.203, 0.021], [0.224, 0.043],
        [0.259, 0.047], [0.296, 0.042], [0.339, 0.064], [0.419, 0.084],
        [0.489, 0.086], [0.519, 0.079], [0.545, 0.061], [0.558, 0.027], [0.566, -0.004]]
      : [[sill - 0.001, -0.008], [0.188, 0.028], [0.225, 0.052], [0.248, 0.042],
        [0.305, 0.048], [0.397, 0.056], [0.464, 0.061], [0.502, 0.054],
        [0.534, 0.031], [0.545, -0.002]];
  const bumper = (x, y, out = 0) => {
    const t = sat((Math.abs(x) - arc + 0.073) / (limit - arc + 0.073));
    const d = profile(section, y) * (1 - 0.84 * t) + out;
    return wrap(x, y, d);
  };
  const xs = [-limit, ...across, limit];
  const rows = detail ? section : [section[0], section[Math.floor(section.length / 2)], section.at(-1)];
  b.patch(truck ? chrome : pride ? graphite : paint, xs.length - 1, rows.length - 1,
    (_, __, i, j) => bumper(xs[i], rows[j][0]));
  if (back && pride) b.patch(dark, xs.length - 1, 1, (_, v, i) => {
    const p = bumper(xs[i], section[0][0]);
    p[2] -= 0.221 * v;
    return p;
  });
  if (detail) {
    for (const s of signs)
      b.patch(plastic, 1, rows.length - 1, (u, _, __, j) => {
        const p = bumper(limit * s, rows[j][0]);
        p[0] -= s * 0.028 * u;
        return p;
      });
    const high = section.at(-1)[0];
    b.patch(rubber, xs.length - 1, 1, (_, v, i) => wrap(xs[i], high + 0.006 * v, 0.004));
  }
  if (!truck && (detail || !pride)) {
    const y = pride ? 0.473 : hatch ? 0.471 : samand ? 0.459 : 0.456;
    const h = pride ? 0.022 : hatch ? 0.056 : samand ? 0.029 : 0.059;
    const depth = pride ? 0.011 : hatch ? 0.032 : 0.018;
    const start = back || hatch ? 0 : 0.317;
    const length = Math.max(arc, limit - (hatch || samand ? 0.058 : 0.008));
    for (const s of signs) {
      const bands = detail ? [0, 0.09, 0.48, 0.92, 1] : [0.25, 0.75];
      b.patch(plastic, detail ? 17 : 8, bands.length - 1, (u, _, __, j) => {
        const v = bands[j], r = h * corner(Math.min(v, 1 - v) * 2);
        const x = mix(start ? start + r * 0.48 : 0, length - r, u);
        return bumper(s * x, y + (2 * v - 1) * h, (detail ? 0.004 : 0.01) + depth * bow(v) ** 0.38);
      });
      if (detail && !pride && !samand && !hatch) {
        b.patch(blue, 14, 1, (u, v) =>
          bumper(s * mix(start, length - 0.024, u), y + h - 0.024 + v * 0.009, depth + 0.007));
      }
    }
    if (detail && !pride && !samand && !hatch) {
      b.patch(plastic, xs.length - 1, 3, (_, v, i, j) => bumper(xs[i], section[j][0], 0.005));
    }
  }
  return bumper;
}

function tail(car, end, bumper) {
  const { b, detail, truck, pride, samand, hatch } = car;
  const { wrap, face, arc, plateY } = end;
  for (const s of signs) {
    const side = (t, y, depth) => wrap(t * s, y, depth);
    if (truck) {
      const base = rounded(side, 0.614, 0.786, 0.592, 0.922, 0.022, 0.009);
      inset(b, base, 3, 3, stop, 'tail', detail && rubber);
      if (detail) {
        for (const [y, cell] of [[0.713, 'reverse'], [0.801, 'indicator']])
          b.patch(lens, 4, 1, decal(side, 0.626, 0.774, y, y + 0.077, 0.008, 0.025), cell);
        b.box(chrome, s * 0.498, 0.934, car.L - 0.074, 0.195, 0.044, 0.034);
      }
      continue;
    }
    // Outer lenses follow the arc, even where it becomes the flank. The
    // different upper/lower paths are the dominant shape from chase view.
    let cluster;
    if (pride) {
      cluster = (u, v, out) => {
        const r = 0.078 * corner((1 - v) * 2.19);
        const t = mix(0.444 + r + 0.004 * v, arc + 0.076 - 1.13 * r, u);
        return side(t, 0.616 + 0.196 * v + 0.003 * bow(u), out + 0.004 + 0.004 * bow(v));
      };
    } else if (hatch) {
      cluster = (u, v, out) => {
        const inside = 0.444 + 0.057 * v + 0.041 * corner(v * 3);
        const t = mix(inside, arc + 0.218 - 0.054 * corner(2 * (1 - v)) - 0.127 * (1 - v) ** 2, u);
        const low = 0.645 + 0.143 * u ** 2.6;
        const high = 0.818 + 0.064 * u + 0.031 * bow(u) - 0.048 * corner(5 * u);
        return side(t, mix(low, high, v), out + 0.009 + 0.013 * bow(v));
      };
    } else if (samand) {
      cluster = (u, v, out) => {
        const t = mix(0.348 + 0.019 * v, arc + 0.212 - 0.234 * v ** 2, u);
        return side(t, 0.638 + 0.175 * v + 0.013 * u, out + 0.009);
      };
    } else {
      cluster = (u, v, out) => {
        const t = mix(0.386 + 0.072 * v + 0.018 * corner((1 - v) * 4), arc + 0.073, u);
        return side(t, 0.607 + 0.189 * v - 0.015 * u, out + 0.008);
      };
    }
    inset(b, cluster, detail ? 14 : 6, detail ? 6 : 2, stop, 'tail', detail && ruby, 0.014, 0.016, 0.038);
    if (pride || samand) {
      const clear = (u, v) => cluster(mix(0.154, samand ? 0.71 - 0.09 * v : 0.599, u),
        (pride ? 0.101 : 0.492) + 0.322 * v, 0.021);
      b.patch(lens, detail ? 8 : 3, detail ? 2 : 1, clear, 'reverse');
      if (detail) {
        b.patch(ruby, 14, 1, (u, v) => cluster(u, 0.438 + 0.018 * v, 0.017));
        if (pride) {
          b.patch(rubber, 14, 1, (u, v) => cluster(u, 0.022 * v, 0.008));
          // Unpainted seal between the detachable corner lamp and the boot.
          b.patch(rubber, 1, 5, (u, v) => cluster(0.009 * u, v, 0.003));
          // Ribbed upper lens, with a separate clear chamber around the
          // amber bulb. Keep the centre of each lens live for stop/turn.
          b.patch(ruby, 14, 1, (u, v) => cluster(u, 0.692 + 0.025 * v, 0.017));
          b.patch(ruby, 14, 1, (u, v) => cluster(u, 0.939 + 0.026 * v, 0.017));
          b.patch(reflector, 1, 2, (u, v) => cluster(0.453 + u * 0.009, 0.121 + 0.282 * v, 0.023));
          b.patch(amber, 3, 2, (u, v) => cluster(0.477 + u * 0.058, 0.213 + 0.078 * v, 0.024));
        } else {
          b.patch(gap, 1, 3, (u, v) => side(0.528 + u * 0.007, 0.638 + 0.183 * v, 0.034));
        }
      }
    } else if (hatch) {
      if (detail) {
        b.patch(smoked, 6, 2, (u, v) => cluster(0.178 + u * 0.181, 0.119 + 0.194 * v, 0.022), 'reverse');
        b.patch(lens, 7, 2, (u, v) => cluster(0.362 + u * 0.343, 0.532 + 0.226 * v, 0.022), 'reverse');
      } else b.patch(lens, 3, 1, (u, v) => cluster(0.36 + u * 0.34, 0.53 + 0.23 * v, 0.022), 'reverse');
    } else {
      b.patch(smoked, detail ? 10 : 4, 2, (u, v) =>
        cluster(mix(0.338 + v * 0.038, 0.987, u), 0.035 + 0.398 * v, 0.021), 'reverse');
    }
  }
  if (truck) {
    if (detail) {
      for (const y of [0.579, 0.813, 1.036])
        b.patch(paint, 8, 2, (u, v) => wrap(1.146 * (u - 0.5), y + 0.043 * v, 0.005 + 0.017 * bow(v)));
    }
    return;
  }
  if (hatch) {
    inset(b, rounded(bumper, -0.089, 0.089, 0.296, 0.357, 0.031, 0.006),
      4, detail ? 5 : 2, stop, 'tail', detail && gap, 0.008);
  }
  if (!detail) {
    if (pride) b.patch(plastic, 4, 1, decal(wrap, -0.343, 0.343, 0.797, 0.842, 0, 0.007));
    return;
  }
  if (pride || hatch || samand) {
    const y = plateY + 0.094;
    const h = samand ? 0.013 : 0.043;
    const reach = samand ? 0.321 : 0.349;
    inset(b, rounded(wrap, -reach, reach, y, y + h, 0.023, 0.003), 10, 4,
      pride ? plastic : paint, undefined, pride ? satin : gap, 0.023, 0.025, 0.154);
    b.patch(dark, 8, 1, (u, v) => wrap((u - 0.5) * reach * 1.918, y - 0.008 + 0.014 * v, 0.014));
    if (pride) {
      disk(b, wrap, chrome, 0, 0.876, 0.019, 0.019, 0.006, 0.009);
      disk(b, wrap, dark, 0, 0.876, 0.011, 0.011, 0.013, 0.006);
      b.patch(enamel, 5, 1, decal(face, -0.606, -0.476, 0.843, 0.878, 0, 0.007), 'SAIPA');
    } else {
      badge(car, wrap, hatch ? 0.875 : 0.905, 0.011, true);
      const y = hatch ? 0.574 : 0.589;
      b.patch(enamel, 4, 1, decal(face, -0.509, -0.357, y, y + 0.031, 0, 0.005), hatch ? 'PEUGEOT' : 'SAMAND');
      if (hatch) b.patch(enamel, 3, 1, decal(face, 0.37, 0.471, y, y + 0.035, 0, 0.005), '206');
    }
  } else {
    // GLX: the number lives down on the bumper. Full width boot moulding,
    // inset centre panel, and a square latch below the lights.
    for (const y of [0.589, 0.803])
      b.patch(gap, 16, 1, (u, v) => wrap((2 * u - 1) * 0.714, y + v * 0.008, 0.006));
    inset(b, rounded(wrap, -0.572, 0.572, 0.55, 0.592, 0.008, 0.006), 12, 2, plastic, undefined, dark);
    b.patch(chrome, 2, 1, decal(wrap, -0.041, 0.041, 0.547, 0.597, 0, 0.018));
    disk(b, wrap, dark, 0, 0.571, 0.011, 0.011, 0.023);
    b.patch(enamel, 4, 1, decal(wrap, -0.587, -0.389, 0.852, 0.889, 0, 0.007), 'PEUGEOT');
    b.patch(enamel, 4, 1, decal(wrap, 0.421, 0.578, 0.852, 0.889, 0, 0.007), '405 GLX');
    badge(car, wrap, 0.867, 0.008, true);
  }
}

function nose(car, end, bumper) {
  const { b, detail, truck, hatch, pride, samand } = car;
  const { wrap, arc, high, deck } = end;
  if (truck) return zamyad(car, end);
  const lo = hatch ? 0.272 : pride ? 0.261 : 0.262;
  const slot = (u, v, out) => {
    const w = hatch ? 0.496 - 0.164 * (1 - v) ** 2.2 : pride ? 0.464 : 0.447;
    const y = lo + v * (hatch ? 0.138 : pride ? 0.103 : 0.106);
    return bumper((2 * u - 1) * w, y, 0.009 + out);
  };
  inset(b, slot, detail ? 12 : 4, detail ? 4 : 1, dark, undefined, detail && plastic, 0.006);
  if (detail)
    for (let k = 0; k < 3; k++)
      b.patch(plastic, 10, 1, (u, v) => slot(u * 0.92 + 0.04, 0.18 + k * 0.247 + v * 0.068, 0.009));
  const gy = hatch ? 0.587 : pride ? 0.603 : samand ? 0.592 : 0.558;
  const gh = hatch ? 0.066 : pride ? 0.127 : samand ? 0.184 : 0.149;
  const w = hatch ? 0.417 : pride ? 0.356 : samand ? 0.372 : 0.418;
  const grille = (u, v, out) => {
    const span = w - (hatch ? -0.031 : 0.066) * (1 - v) - 0.026 * corner(3 * v);
    return wrap((2 * u - 1) * span, gy + v * gh + bow(u) * 0.003, out + 0.007);
  };
  inset(b, grille, detail ? 12 : 4, detail ? 4 : 1, dark, undefined,
    detail && (pride ? bright : samand ? chrome : plastic), 0.007, 0.026, pride ? 0.108 : 0.051);
  if (detail && !hatch) {
    if (samand || pride) {
      const n = samand ? 25 : 9;
      for (let i = 1; i < n; i++) {
          b.patch(pride ? rubber : plastic, 2, 1, (u, v) => grille((i + 0.34 * u) / n, 0.112 + 0.794 * v, 0.011 + 0.008 * bow(u)));
      }
    }
    if (!samand) {
      for (const h of pride ? [0.519] : [0.103, 0.403, 0.709]) {
        b.patch(pride ? bright : paint, 12, 2, (u, v) => grille(u, h + 0.136 * (v - 0.5), 0.015 + 0.009 * bow(v)));
      }
    }
  }
  for (const s of signs) {
    if (samand || hatch) {
      const surface = (x, y, out) => bumper(x * s, y, out);
      inset(b, rounded(surface, 0.527, 0.688, 0.27, 0.375, 0.052, 0.006),
        5, detail ? 5 : 2, lens, 'head', detail && rubber, 0.013, 0.091, 0.093);
    }
    if (hatch) {
      // One lens, folded around the hood edge. The lid swallows most of
      // the outer end; the inner point sits down beside the grille.
      const lensPoint = (u, v, out) => {
        const x = (0.292 + 0.107 * v + u * (0.538 - 0.036 * v)) * s;
        const t = sat((v - 0.392) / 0.608);
        const height = high + 0.049 * (1 - (x / arc) ** 2);
        const y = mix(0.576 + 0.074 * u ** 2.4, height, sat(v / 0.392));
        const p = v <= 0.392 ? wrap(x, y, 0.008 + out)
          : deck(x / arc, 1 - t * (0.015 + 0.519 * u ** 1.66), 0.008 + out);
        p[2] -= 0.008 * bow(u) * bow(v);
        return p;
      };
      inset(b, lensPoint, detail ? 13 : 5, detail ? 7 : 3, lens, 'head', detail && plastic, 0.01, 0.015, 0.056);
      if (detail) {
        b.patch(chrome, 2, 6, (u, v) => lensPoint(0.632 + 0.014 * u, 0.074 + 0.83 * v, 0.014));
        optics(b, lensPoint, 0.423, 0.365, 0.156, 0.204);
      }
    } else {
      const cluster = (u, v, out) => {
        const inner = w + 0.003 + (pride ? -0.047 : samand ? 0.059 : -0.067) * (1 - v) + 0.016 * corner(v * 3);
        const ext = arc + (pride ? 0.011 : samand ? -0.043 : 0.023) -
          (pride ? 0.126 * v ** 2 : 0.045 * v) - 0.021 * corner(4 * v);
        const y = mix(pride ? 0.577 : samand ? 0.604 : 0.561, high - 0.017, v);
        return wrap(s * mix(inner, ext, u), y + bow(u) * 0.008, out + 0.01 + 0.013 * bow(v));
      };
      inset(b, cluster, detail ? 13 : 6, detail ? 5 : 2, lens, 'head', detail && plastic, 0.011, 0.018, 0.044);
      if (detail) {
        const t = samand ? 0.841 : 0.694;
        b.patch(gap, 1, 4, (u, v) => cluster(t + 0.009 * u, 0.039 + 0.914 * v, 0.015));
        b.patch(lens, 6, 4, (u, v) => cluster(mix(t + 0.011, 0.978, u), 0.066 + 0.857 * v, 0.016),
          pride || samand ? 'reverse' : 'indicator');
        b.patch(amber, 4, 2, (u, v) => cluster(t + 0.05 + 0.045 * u, 0.313 + 0.268 * v, 0.02));
        optics(b, cluster, 0.334, 0.497, 0.227, 0.379);
      } else {
        b.patch(lens, 3, 1, (u, v) => cluster(0.727 + 0.243 * u, 0.071 + v * 0.829, 0.013),
          pride || samand ? 'reverse' : 'indicator');
      }
    }
  }
  if (detail) badge(car, wrap, gy + gh * 0.536, 0.033, false);
}

// Faceted reflector rim around the main beam, with a bright lower lip.
// The atlas lens inside it still carries the traffic lighting role.
function optics(b, unit, x, y, rx, ry) {
  const ring = (a, v) => {
    const r = 1 - 0.104 * v;
    return unit(x + rx * Math.cos(a) * r, y + ry * Math.sin(a) * r, 0.014 + 0.005 * v);
  };
  b.patch(reflector, 12, 1, (u, v) => ring(Math.PI * u, v));
  b.patch(bright, 12, 1, (u, v) => ring(Math.PI * (u + 1), v));
}

function badge({ b, pride, samand }, wrap, y, d, back) {
  if (pride) {
    disk(b, wrap, bright, 0, y, 0.055, 0.036, d, 0.016, 20);
    disk(b, wrap, ruby, 0, y, 0.048, 0.029, d + 0.008, 0.014, 20);
    seam(b, wrap, [[-0.017, y + 0.013], [0, y + 0.022], [0.017, y + 0.013], [0, y + 0.002],
      [0, y - 0.019], [0.017, y - 0.009], [0.017, y + 0.013]], 0.005, d + 0.022, bright);
    return;
  }
  const w = back ? 0.039 : 0.068;
  const stamp = (x, h, out) => wrap(x * w, y + h * w, d + out);
  inset(b, (u, v, out) => stamp((u * 2 - 1) * (0.716 + 0.287 * v - 0.211 * corner(v * 3)),
    v * 1.769 - 0.899, out), 5, 4, dark, undefined, bright, 0.009, 0.094, 0.072);
  if (samand) {
    seam(b, stamp, [[0.13, -0.592], [-0.246, 0.063], [-0.546, -0.109], [-0.207, 0.318],
      [0.348, 0.568], [0.201, 0.184], [0.438, -0.22]], 0.17, 0.013, bright);
  } else {
    const relief = (points, width) => seam(b, stamp, points, width, 0.013, bright);
    relief([[0.229, 0.464], [-0.055, 0.571], [-0.09, 0.274], [0.106, -0.127]], 0.276);
    relief([[-0.483, 0.257], [-0.206, 0.122], [0, 0.172]], 0.121);
    relief([[-0.48, -0.054], [-0.167, -0.037], [0, 0.094]], 0.104);
    relief([[0.047, -0.111], [-0.222, -0.453], [-0.419, -0.447]], 0.134);
    relief([[0.327, -0.489], [0.181, -0.424], [0.127, -0.139], [0.411, 0.043],
      [0.511, 0.419], [0.383, 0.472]], 0.093);
  }
}

function zamyad({ b, detail, L }, { wrap }) {
  inset(b, rounded(wrap, -0.592, 0.592, 0.526, 0.838, 0.021, 0.009),
    8, 3, dark, undefined, detail && chrome, 0.013);
  for (let i = 0; i <= 3; i++)
    b.patch(chrome, detail ? 10 : 3, 1, (u, v) => wrap((u - 0.5) * 1.202, 0.521 + 0.103 * i + v * 0.016, 0.039));
  for (let i = -4; i <= 4; i++)
    b.patch(chrome, 1, 1, (u, v) => wrap(0.146 * i + u * 0.013 - 0.007, 0.528 + v * 0.307, 0.036));
  for (const s of signs) {
    b.patch(bright, detail ? 8 : 3, detail ? 5 : 2, decal(wrap, s * 0.594, s * 0.847, 0.509, 0.953, 0.031, 0.021));
    const head = (x, y, d) => [s * x, y, -L + 0.05 - d];
    for (const y of [0.627, 0.838]) {
      disk(b, head, dark, 0.695, y, 0.099, 0.099, 0.001, 0.008);
      disk(b, head, chrome, 0.695, y, 0.089, 0.089, 0.009, 0.006);
      if (detail) {
        const lamp = rounded(head, 0.615, 0.775, y - 0.08, y + 0.08, 0.08, 0.017);
        b.patch(lens, 6, 8, (u, v) => lamp(u, v, 0.015 * bow(u) * bow(v)), 'head');
      }
    }
    for (let i = 0; i < 3; i++)
      b.patch(lens, 2, 1, (u, v) => wrap(s * (0.448 + u * 0.129), 0.54 + i * 0.102 + 0.081 * v, 0.032),
        i === 1 ? 'indicator' : 'reverse');
  }
  if (detail) b.patch(enamel, 3, 1, decal(wrap, -0.106, -0.295, 0.647, 0.715, 0, 0.044), 'ZAMYAD');
}
