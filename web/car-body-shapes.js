// All of these stamps are drawn on a surface (distance along the panel,
// height, stand-off). A lamp, its bezel and a reflector can therefore turn
// onto a wing without needing a second copy of the texture on the side.
export const signs = [-1, 1],
  mix = (a, b, t) => a + (b - a) * t,
  sat = (t) => Math.min(1, Math.max(0, t)),
  bow = (t) => 4 * t * (1 - t),
  corner = (t) => 1 - Math.sqrt(1 - (1 - sat(t)) ** 2);

export const gap = [0x423e3d, 0, 0.59, 0.04, 0],
  satin = [0x45484b, 0, 0.43, 0.14, 0],
  bright = [0xebecef, 0, 0.19, 0.54, 0];

export function rounded(surface, left, right, bottom, top, radius, depth) {
  const r = Math.min(radius, (top - bottom) / 2);
  return (u, v, out) => {
    const trim = r ? Math.sign(right - left) * r * corner(Math.min(v, 1 - v) * (top - bottom) / r) : 0;
    return surface(mix(left + trim, right - trim, u), mix(bottom, top, v), depth + out);
  };
}

// Bevel the perimeter only, leaving the full atlas cell for the face.
export function inset(b, point, nx, ny, style, tile, rim, depth = 0.009, du = 0.025, dv = 0.052) {
  const p = (u, v, t) => point(mix(u, 1 - u, du * t), mix(v, 1 - v, dv * t), t * depth);
  if (rim) {
    for (const edge of [0, 1]) {
      b.patch(rim, nx, 1, (u, v) => p(u, edge, v));
      b.patch(rim, ny, 1, (u, v) => p(edge, u, v));
    }
  }
  b.patch(style, nx, ny, (u, v) => p(u, v, rim ? 1 : 0), tile);
}

export function disk(b, surface, style, x, y, rx, ry, depth, crown = 0, n = 12) {
  b.patch(style, n, 1, (u, v) => {
    const a = u * 2 * Math.PI;
    return surface(x + rx * v * Math.cos(a), y + ry * v * Math.sin(a), depth + crown * (1 - v));
  });
}

export function seam(b, surface, points, width = 0.006, depth = 0.004, style = gap) {
  b.patch(style, points.length - 1, 1, (_, v, i) => {
    const a = points[Math.max(0, i - 1)], c = points[Math.min(i + 1, points.length - 1)];
    const dx = c[0] - a[0], dy = c[1] - a[1], w = (v - 0.5) * width / Math.hypot(dx, dy);
    return surface(points[i][0] - dy * w, points[i][1] + dx * w, depth);
  });
}

export function profile(rows, x) {
  for (let i = 1; i < rows.length; i++) {
    const [h, d] = rows[i], [lo, a] = rows[i - 1];
    if (x <= h) return mix(a, d, sat((x - lo) / (h - lo)));
  }
  return rows.at(-1)[1];
}
