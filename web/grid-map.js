import { $, coord } from './hud.js';
import { cellDescription, cellView } from './cell-atlas.js';
import {
  SIZE, TOTAL, WEST, NORTH, WIDTH, HEIGHT, cellId, cellAt, parseCell, centerOf, ringOf,
  reviewed, nextCell,
} from './grid.js';

const colors = { open: '#43506a', site: '#9989ff', active: '#ffae55', done: '#35dab0' };
const labels = { open: 'Not started', site: 'Places added', active: 'In progress', done: 'Reviewed' };
const walkLabels = ['Pending', 'Walk passed', 'Check needed', 'No dry path'];
const walkColors = ['#43506a', '#51ceea', '#ff8063', '#b69bff'];
const heat = ['#7159ed', '#a050f4', '#d84ebc', '#f54987', '#ff6753', '#ff943d', '#ffca50'];
const count = (n) => n.toLocaleString('en-US');
const places = (n) => `${count(n)} ${n === 1 ? 'place' : 'places'}`;
const footprints = (n) => `${count(n)} ${n === 1 ? 'footprint' : 'footprints'}`;
const clamp = (n) => Math.min(SIZE, Math.max(0, n));

// Use the very same integer cutoffs for the legend and the cell fills.
function densityScale(max) {
  const steps = Math.min(max, heat.length);
  const bands = [{ color: colors.open, label: '0', limit: 0 }];
  for (let i = 1; i <= steps; i++) {
    const min = bands.at(-1).limit + 1;
    const limit = Math.floor((i * max) / steps);
    const color = heat[Math.ceil((i * heat.length) / steps) - 1];
    bands.push({ color, limit, label: min === limit ? `${min}` : `${min}–${limit}` });
  }
  return bands;
}

export class GridMap {
  cells = new Map();
  full = false;
  walks = new Uint8Array(TOTAL);
  async loadFootprints() {
    try {
      const r = await fetch('/assets/grid-buildings.bin');
      const data = new Uint16Array(await r.arrayBuffer());
      if (!r.ok || data.length !== TOTAL * 2) throw Error('Invalid building counts');
      this.footprints = data;
    } catch (error) {
      console.warn('Building counts unavailable', error);
    }
  }
  async loadWalks() {
    if (this.fetching || !this.work.active || this.work.mode !== 'walks') return;
    this.fetching = true;
    try {
      const r = await fetch('/assets/grid-walks.bin', { cache: 'no-store' });
      const data = new Uint8Array(await r.arrayBuffer());
      if (!r.ok || data.length !== TOTAL) throw Error('Invalid walking check data');
      this.walks = data;
      if (this.work.mode === 'walks' && this.work.active) {
        this.walkLegend();
        this.describe(false);
        this.work.refresh();
      }
    } catch {
      if (this.work.mode === 'walks') $('gridTotals').textContent = 'Walking checks unavailable';
    } finally {
      this.fetching = false;
    }
  }
  walkLegend() {
    const totals = [0, 0, 0, 0];
    this.walkMap ??= document.createElement('canvas');
    this.walkMap.width = this.walkMap.height = SIZE;
    const ctx = this.walkMap.getContext('2d');
    for (const [k, status] of this.walks.entries()) {
      totals[status]++;
      if (!status) continue;
      ctx.fillStyle = walkColors[status];
      ctx.fillRect(k % SIZE, Math.floor(k / SIZE), 1, 1);
    }
    $('gridTotals').textContent = `${count(totals[1])} / ${count(TOTAL)} walks passed`;
    $('gridKey').innerHTML = walkLabels.map((s, i) =>
      `<span><i style="background:${walkColors[i]}"></i>${s} <b>${count(totals[i])}</b></span>`,
    ).join('');
  }
  constructor(work, visit) {
    this.work = work;
    this.v = work.v;
    setInterval(() => {
      if (!document.hidden) this.loadWalks();
    }, 15000);
    $('gridForm').onsubmit = (e) => {
      e.preventDefault();
      const input = $('gridId'), k = parseCell(input.value);
      if (k < 0) {
        input.setCustomValidity('Enter a grid ID from R001-C001 to R256-C256.');
        input.reportValidity();
        return;
      }
      this.select(k, true);
      input.blur();
    };
    $('gridId').oninput = (e) => e.target.setCustomValidity('');
    $('gridPeak').onclick = () => this.select(this.peak, true);
    $('gridCenter').onclick = () => this.select(cellAt(0, 0), true);
    $('gridCity').onclick = () => this.fit(true);
    $('gridNext').onclick = () => this.select(nextCell(), true);
    $('gridVisit').onclick = () => {
      const k = this.selected;
      visit(cellId(k), cellView(k));
    };
    $('gridZoom').onclick = () => this.fit(false);
  }
  recount() {
    this.cells.clear();
    const add = (k, kind) => {
      if (k < 0) return;
      if (!this.cells.has(k)) this.cells.set(k, { built: 0, published: 0 });
      if (kind) this.cells.get(k)[kind]++;
    };
    for (const k of reviewed.keys()) add(k);
    for (const p of this.work.built) add(cellAt(...p), 'built');
    for (const p of this.work.hud.custom) add(cellAt(p[2], p[3]), 'published');

    const { mode } = this.work;
    const buildings = mode === 'footprints';
    const measure = buildings ? footprints : places;
    if (buildings) {
      for (let k = 0; k < TOTAL; k++) {
        const n = this.footprints[2 * k] + this.footprints[2 * k + 1];
        if (n) add(k);
        if (this.cells.has(k)) this.cells.get(k).footprints = n;
      }
    }
    const progress = mode === 'progress' || mode === 'walks';
    const totals = { done: 0, active: 0, site: 0, open: TOTAL - this.cells.size };
    let total = 0, occupied = 0, max = 0;
    this.peak = -1;
    for (const [k, item] of this.cells) {
      item.stage = reviewed.get(k)?.stage || 'site';
      totals[item.stage]++;
      item.value = progress || mode === 'all' ? item.built + item.published : item[mode];
      total += item.value;
      if (item.value) occupied++;
      if (item.value > max) {
        max = item.value;
        this.peak = k;
      }
    }
    const bands = densityScale(max);
    for (const item of this.cells.values()) {
      item.color = progress ? colors[item.stage] : bands.find((b) => b.limit >= item.value).color;
    }
    const key = $('gridKey');
    key.replaceChildren();
    key.classList.toggle('density', !progress);
    key.classList.toggle('footprints', buildings);
    key.hidden = !progress && !max;
    $('gridPeak').hidden = progress || !max;
    $('gridPeak').title = max ? `Focus ${cellId(this.peak)} · ${measure(max)}` : '';
    $('gridNext').disabled = nextCell() < 0;
    if (mode === 'walks') {
      this.walkLegend();
      this.loadWalks();
    } else if (progress) {
      $('gridTotals').textContent = `${count(totals.done)} / ${count(TOTAL)} reviewed`;
      for (const stage of Object.keys(labels)) {
        const el = document.createElement('span');
        el.innerHTML = `<i style="background:${colors[stage]}"></i>${labels[stage]} <b>${count(totals[stage])}</b>`;
        key.append(el);
      }
    } else {
      $('gridTotals').textContent = total
        ? `${measure(total)} in ${count(occupied)} ${occupied === 1 ? 'cell' : 'cells'}`
        : mode === 'published' ? 'No published places yet' : 'No completed places yet';
      for (const { color, label } of bands) {
        const el = document.createElement('span');
        el.style.setProperty('--swatch', color);
        el.textContent = label;
        key.append(el);
      }
    }
    // Keep an inspected cell and any partially typed search through live updates.
    if (this.selected == null) {
      this.selected = !progress && max ? this.peak : Math.max(0, nextCell());
    }
    this.describe(document.activeElement !== $('gridId'));
  }
  describe(syncInput = true) {
    const k = this.selected, info = reviewed.get(k), data = this.cells.get(k);
    const stage = data?.stage || 'open', id = cellId(k);
    if (syncInput) {
      $('gridId').value = id;
      $('gridId').setCustomValidity('');
    }
    const progress = this.work.mode === 'progress';
    $('gridSelection').textContent = id;
    $('gridStatus').textContent = progress ? labels[stage] : places(data?.value || 0);
    $('gridStatus').style.color = progress && data ? colors[stage] : '';
    if (this.work.mode === 'walks') {
      $('gridStatus').textContent = walkLabels[this.walks[k]];
      $('gridStatus').style.color = this.walks[k] ? walkColors[this.walks[k]] : '';
    }
    $('gridPlace').textContent = info?.name || cellDescription(k) || `Ring ${ringOf(k)} · ${coord(centerOf(k))}`;
    $('gridPlace').title = `Ring ${ringOf(k)} · ${coord(centerOf(k))}`;
    $('gridCounts').textContent = `${data?.built || 0} built-in · ${data?.published || 0} published`;
    if (this.work.mode === 'footprints') {
      $('gridStatus').textContent = footprints(data?.value || 0);
      $('gridCounts').textContent = `${this.footprints[2 * k + 1]} satellite-derived · ${this.footprints[2 * k]} OpenStreetMap`;
    }
  }
  fit(full = this.full) {
    this.full = full;
    const v = this.v, pane = $('workPane').getBoundingClientRect();
    const sheet = pane.right > v.w * 0.75;
    const left = sheet ? 12 : pane.right + 14;
    const top = document.querySelector('header').getBoundingClientRect().bottom + 12;
    const w = Math.max(100, v.w - left - 12);
    const h = Math.max(60, (sheet ? pane.top - 10 : v.h - 32) - top);
    const [x, z] = full ? [0, 0] : centerOf(this.selected);
    v.workScale = Math.max((-2 * WEST) / w, (-2 * NORTH) / h);
    v.scale = full ? v.workScale : Math.max((WIDTH * (sheet ? 3.5 : 6.5)) / w, (HEIGHT * 4.5) / h);
    v.heading = v.pitch = 0;
    // Pan limits and keyboard zoom use the centre of the unobstructed map.
    v.workOffset = [left + w / 2 - v.w / 2, top + h / 2 - v.h / 2];
    v.x = x - v.workOffset[0] * v.scale;
    v.y = z - v.workOffset[1] * v.scale;
    this.work.refresh();
  }
  select(k, focus = false) {
    if (k < 0 || k >= TOTAL) return;
    this.selected = k;
    this.describe();
    if (focus) this.fit(false);
    else this.work.refresh();
  }
  pick(p, focus = this.v.scale > WIDTH / 24) {
    this.select(cellAt(...p), focus);
  }
  draw(c) {
    const v = this.v, walking = this.work.mode === 'walks', progress = this.work.mode === 'progress';
    const buildings = this.work.mode === 'footprints';
    const [x0, z0] = v.project(WEST, NORTH), w = WIDTH / v.scale, h = HEIGHT / v.scale;
    const minCol = clamp(Math.floor(-x0 / w)), maxCol = clamp(Math.ceil((v.w - x0) / w));
    const minRow = clamp(Math.floor(-z0 / h)), maxRow = clamp(Math.ceil((v.h - z0) / h));
    c.save();
    c.fillStyle = w < 12 ? '#080d22a1' : '#0c112846';
    c.fillRect(0, 0, v.w, v.h);
    c.fillStyle = colors.open + '37';
    c.fillRect(x0, z0, w * SIZE, h * SIZE);
    // At full extent a cell can be smaller than a pixel. Draw the occupied
    // centres as dots until the individual rectangles can be distinguished.
    if (walking) {
      c.imageSmoothingEnabled = false;
      c.globalAlpha = 0.6;
      c.drawImage(this.walkMap, x0, z0, w * SIZE, h * SIZE);
      c.globalAlpha = 1;
    } else for (const [k, d] of this.cells) {
      if (!progress && !d.value) continue;
      const x = x0 + (k % SIZE) * w, y = z0 + Math.floor(k / SIZE) * h;
      if (x + w < 0 || x > v.w || y + h < 0 || y > v.h) continue;
      c.fillStyle = d.color + (w < 15 ? 'ff' : 'a8');
      if (w < 5 && !buildings) {
        c.beginPath();
        c.arc(x + w / 2, y + h / 2, 2.4, 0, Math.PI * 2);
        c.fill();
      } else c.fillRect(x, y, w, h);
    }
    for (const major of [false, true]) {
      if (!major && w < 5) continue;
      c.strokeStyle = w < 9 ? '#b8c5ed32' : major ? '#dce4ff77' : '#dce4ff49';
      c.lineWidth = major ? 1.15 : 0.7;
      c.beginPath();
      for (let j = minCol; j <= maxCol; j++) {
        if ((j % 8 === 0) !== major) continue;
        const x = x0 + j * w;
        c.moveTo(x, z0);
        c.lineTo(x, z0 + h * SIZE);
      }
      for (let j = minRow; j <= maxRow; j++) {
        if ((j % 8 === 0) !== major) continue;
        const y = z0 + j * h;
        c.moveTo(x0, y);
        c.lineTo(x0 + w * SIZE, y);
      }
      c.stroke();
    }
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    if (w >= 28) {
      const detail = w >= 88;
      c.font = detail ? '600 12px monospace' : '700 12px Inter';
      for (let r = minRow; r < maxRow; r++) {
        for (let j = minCol; j < maxCol; j++) {
          const k = r * SIZE + j, d = this.cells.get(k);
          const occupied = walking ? !!this.walks[k] : progress ? !!d : !!d?.value;
          if (!detail && (!occupied || progress || walking)) continue;
          const x = x0 + (j + 0.5) * w, y = z0 + (r + 0.5) * h;
          const tag = detail && occupied &&
            (walking ? walkLabels[this.walks[k]] : progress ? labels[d.stage] :
              buildings ? footprints(d.value) : places(d.value));
          const width = detail ? Math.min(w - 6, 96) : Math.min(w - 4, 34);
          const height = tag ? 40 : detail ? 22 : 18;
          c.fillStyle = occupied || k === this.selected ? '#101427ed' : '#101427a8';
          c.beginPath();
          c.roundRect(x - width / 2, y - height / 2, width, height, 6);
          c.fill();
          c.fillStyle = occupied || k === this.selected ? 'white' : '#c3cbe3';
          c.fillText(detail ? cellId(k) : d.value, x, y - (tag ? 8 : 0), width - 6);
          if (tag) {
            c.font = '600 11px Inter';
            c.fillStyle = walking ? walkColors[this.walks[k]] : progress ? colors[d.stage] : '#ffe3a3';
            c.fillText(tag, x, y + 9, width - 6);
            c.font = '600 12px monospace';
          }
        }
      }
    }
    const [x, y] = v.project(...centerOf(this.selected));
    c.beginPath();
    if (w > 12) c.rect(x - w / 2 + 1, y - h / 2 + 1, w - 2, h - 2);
    else c.arc(x, y, 7, 0, Math.PI * 2);
    c.strokeStyle = '#0a0e20ac';
    c.lineWidth = 5;
    c.stroke();
    c.strokeStyle = '#fff';
    c.lineWidth = 2.4;
    c.stroke();
    c.restore();
  }
}
