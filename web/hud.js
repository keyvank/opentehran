import icons from './vendor/icons.js';
import { drawBridges } from './bridges.js';
import { drawTransit, stations } from './transit.js';
import { kinds, districts, places } from './places.js';
import { lakeMap } from './chitgar-plan.js';

export const $ = (id) => document.getElementById(id);
export const esc = (text) => String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const icon = (name) =>
  `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icons[name] || icons['map-pin']}</svg>`;
export const type = (p) => kinds[p[4]] || kinds.place;
export const name = (p) => p[0] || p[1];
export const approx = (n) => (n < 1000 ? `${Math.round(n)} m` : `${(n / 1000).toFixed(1)} km`);
export const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const point = (p) => [p[2], p[3]];
export const coord = ([x, y]) =>
  `${(35.7 - y / 110950).toFixed(5)}° N, ${(51.4 + x / 90500).toFixed(5)}° E`;

function stroke(c, line, color, width) {
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke(line);
}

function routeLine(c, v, state) {
  if (!state.route) return;
  const { line } = state.route;
  const path = new Path2D();
  const start = v.project(...state.player);
  path.moveTo(...start);
  const points = [start];
  for (let i = state.segment + 1; i < line.length; i++) {
    const p = v.project(...line[i]);
    points.push(p);
    path.lineTo(...p);
  }
  const end = v.project(...point(state.dest));
  const width = v.w < 710 ? 6 : 8;
  c.save();
  c.lineCap = c.lineJoin = 'round';
  stroke(c, path, '#170b39ca', width + 5);
  c.shadowBlur = 15;
  c.shadowColor = '#8734ff';
  stroke(c, path, '#ae74ff', width + 1.5);
  c.shadowBlur = 0;
  stroke(c, path, '#8e3cff', width - 1.6);
  let gap = 65;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1],
      b = points[i],
      len = dist(a, b);
    for (; gap < len; gap += 103) {
      const x = a[0] + ((b[0] - a[0]) * gap) / len,
        y = a[1] + ((b[1] - a[1]) * gap) / len;
      if (dist([x, y], end) < 46) continue;
      c.save();
      c.translate(x, y);
      c.rotate(Math.atan2(b[1] - a[1], b[0] - a[0]));
      c.beginPath();
      c.moveTo(-2, -3);
      c.lineTo(1, 0);
      c.lineTo(-2, 3);
      c.strokeStyle = '#fffd';
      c.lineWidth = 1.9;
      c.stroke();
      c.restore();
    }
    gap -= len;
  }
  if (dist(points.at(-1), end) > 8) {
    c.beginPath();
    c.moveTo(...points.at(-1));
    c.lineTo(...end);
    c.lineWidth = 4;
    c.setLineDash([1, 7]);
    c.strokeStyle = '#e3cbff';
    c.stroke();
  }
  c.restore();
}

export class Hud {
  constructor(city, state, select) {
    this.city = city;
    this.state = state;
    this.select = select;
    this.ctx = $('overlay').getContext('2d');
    this.markers = new Map();
    this.hidden = new Set();
    this.custom = [];
  }
  resize() {
    const v = this.city.view,
      c = this.ctx;
    c.canvas.width = v.w * v.ratio;
    c.canvas.height = v.h * v.ratio;
    c.setTransform(v.ratio, 0, 0, v.ratio, 0, 0);
  }
  draw() {
    const v = this.city.view,
      c = this.ctx,
      s = this.state;
    c.clearRect(0, 0, v.w, v.h);
    if (this.work?.active) {
      this.work.draw(c);
      return;
    }
    lakeMap(c, v);
    drawBridges(c, v, this.city.layers.bridges);
    if (this.city.layers.metro) drawTransit(c, v);
    const busy = [];
    for (const el of document.querySelectorAll(
      '.brand,.toolbar,.tools,#card,.hints,footer,#trip,#guidance',
    )) {
      const { x, y, width: w, height: h } = el.getBoundingClientRect();
      if (w > 0) busy.push([x + w / 2, y + h / 2, w / 2 - 5, h / 2 - 5]);
    }
    const free = (x, y, w, h) => {
      if (x < 0 || y < 0 || x > v.w || y > v.h) return false;
      for (const [px, py, a, b] of busy)
        if (Math.abs(x - px) < a + w && Math.abs(y - py) < b + h) return false;
      busy.push([x, y, w, h]);
      return true;
    };
    const player = v.project(...s.player);
    $('pointer').style.transform =
      `translate(${player[0]}px,${player[1]}px) translate(-50%,-50%) rotate(${s.angle - v.heading}rad)`;
    busy.push([...player, 38, 38]);
    $('pin').hidden = !s.dest;
    if (s.dest) {
      const [x, y] = v.project(...point(s.dest));
      const flip = x > v.w - 150;
      $('pin').classList.toggle('flip', flip);
      $('pin').style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px) translate(-50%,-96%)`;
      busy.push([x, y - 24, 28, 34], [x + (flip ? -80 : 80), y - 31, 63, 21]);
    }
    if (s.route) {
      let a = player;
      for (let i = s.segment + 1; i < s.route.line.length; i++) {
        const b = v.project(...s.route.line[i]);
        const d = dist(a, b);
        if (d < 15) continue;
        if (d < 5500)
          for (let j = 0; j < d; j += 20) {
            const x = a[0] + ((b[0] - a[0]) * j) / d,
              y = a[1] + ((b[1] - a[1]) * j) / d;
            if (x >= 0 && y >= 0 && x < v.w && y < v.h) busy.push([x, y, 1, 1]);
          }
        a = b;
      }
    }
    const show = new Set();
    const placesInView = [
      ...this.custom,
      ...s.saved,
      ...places,
      ...stations.filter((s) => s.street && v.scale < 8 && !this.city.layers.metro).map((s) => s.place),
      ...(v.scale < 7 ? this.city.poi || [] : []),
    ];
    for (const p of placesInView) {
      const [glyph, color, category] = type(p);
      if (
        this.hidden.has(category) ||
        (p[4] === 'place' && !s.saved.includes(p) && !this.custom.includes(p))
      )
        continue;
      const [x, y] = v.project(...point(p));
      if (x < 19 || x > v.w - 19 || y < 19 || y > v.h - 19) continue;
      const padding = v.scale < 7 ? 35 : v.scale > 25 ? 28 : 33;
      if (!free(x, y, padding, padding)) continue;
      let button = this.markers.get(p);
      if (!button) {
        button = document.createElement('button');
        button.className = 'marker';
        button.style.setProperty('--color', color);
        button.ariaLabel = name(p);
        button.innerHTML = icon(glyph);
        button.onclick = () => this.select(p);
        this.markers.set(p, button);
        $('markers').append(button);
      }
      button.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px) translate(-50%,-50%)`;
      show.add(p);
    }
    for (const [p, b] of this.markers) {
      if (!show.has(p)) {
        b.remove();
        this.markers.delete(p);
      }
    }
    if (this.city.layers.labels) {
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.lineJoin = 'round';
      const spacing = v.scale > 24 ? 1.6 : 2;
      const size = v.w < 710 ? 10 : v.scale > 28 ? 11 : 12;
      c.font = `700 ${size}px Inter`;
      c.letterSpacing = `${spacing}px`;
      c.fillStyle = '#e1e2e8';
      c.strokeStyle = '#13151aeb';
      c.lineWidth = 3.5;
      c.shadowColor = '#080a10';
      c.shadowBlur = 4;
      const seen = new Set();
      const list = v.scale < 8 ? [...districts, ...this.city.districts] : districts;
      for (const [raw, x, y] of list) {
        const [px, py] = v.project(x, y);
        if (px < 0 || px > v.w || py < 0 || py > v.h) continue;
        const text = raw.toUpperCase();
        const w = text.length * (size * 0.34 + spacing / 2);
        if (
          px < w ||
          px > v.w - w ||
          py < 12 ||
          py > v.h - 12 ||
          seen.has(text) ||
          !free(px, py, w + 14, 18)
        )
          continue;
        seen.add(text);
        c.strokeText(text, px, py);
        c.fillText(text, px, py);
      }
      c.shadowBlur = 0;
      c.letterSpacing = '0px';
      c.font = '600 12px Inter,Vazir';
      c.fillStyle = '#f0f0f4';
      const names = new Set();
      for (const tile of this.city.tiles.values()) {
        if (!tile.visible) continue;
        for (const [x, y, angle, length, cls, text] of tile.labels) {
          if (length / v.scale < 65 || names.has(text) || (v.scale > 2 && cls < 5)) continue;
          const [px, py] = v.project(x, y);
          if (px < 0 || py < 0 || px > v.w || py > v.h) continue;
          const w = c.measureText(text).width;
          if (w > length / v.scale || !free(px, py, w / 2 + 12, 22)) continue;
          names.add(text);
          const a = (angle * Math.PI) / 180 - v.heading;
          c.save();
          c.translate(px, py);
          c.rotate(Math.atan(Math.tan(a) * v.cp));
          c.strokeText(text, 0, 0);
          c.fillText(text, 0, 0);
          c.restore();
        }
      }
    }
    routeLine(c, v, s);
    $('north').style.transform = `rotate(${-v.heading}rad)`;
    $('tilt').classList.toggle('active', !!v.pitch);
    $('tilt').textContent = v.pitch ? '2D' : '3D';
    const m =
      [10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000].filter((n) => n < 115 * v.scale).at(-1) || 10;
    $('scale').textContent = approx(m).replace('.0 km', ' km');
    $('scale').style.width = `${m / v.scale}px`;
  }
}
