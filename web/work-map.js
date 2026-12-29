import { $ } from './hud.js';
import { tours } from './district.js';
import { AZADI } from './scenery.js';
import { sites } from './sites.js';
import { tarashtPlaces } from './tarasht-plan.js';
import { saadatPlaces } from './saadat-plan.js';
import { velenjakPlaces } from './velenjak-plan.js';
import { campusPlaces } from './campus-plan.js';
import { GridMap } from './grid-map.js';
import { checked } from './cells/checked.js';
import {coreSites} from './enghelab-plan.js';
import { milad } from './milad-plan.js';
import { regionalPlaces } from './destinations/regions.js';

function contains([x, y], ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [a, b] = ring[i],
      [c, d] = ring[j];
    if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) inside = !inside;
  }
  return inside;
}

// Count built features rather than giving every auto-extruded building
// credit. The contribution layer comes only from successful publications.
export class WorkMap {
  active = false;
  mode = 'all';
  constructor(hud, refresh, closeMenus, visit) {
    this.hud = hud;
    this.v = hud.city.view;
    this.refresh = refresh;
    this.closeMenus = closeMenus;
    this.grid = new GridMap(this, visit);
    $('gridLayer').onclick = () => this.layer(true);
    $('districtLayer').onclick = () => this.layer(false);
    $('work').onclick = () => this.toggle();
    $('exitWork').onclick = () => this.toggle();
    $('workMode').onchange = (e) => {
      this.mode = e.target.value;
      this.recount();
      if (this.gridActive && this.grid.full) this.grid.fit(true);
      refresh();
    };
  }
  async load() {
    const [districts, area] = await Promise.all([
      fetch('/assets/districts.json').then((r) => r.json()),
      fetch('/assets/azadi/district.json').then((r) => r.json()),
      this.grid.loadFootprints(),
    ]);
    this.districts = districts;
    this.built = [
      AZADI,
      milad,
      ...regionalPlaces.filter(p => !['view', 'district', 'street'].includes(p[4])).map(p => p.slice(2, 4)),
      ...sites.map((s) => [s.x, s.z]),
      ...coreSites,
      ...Object.values(checked).flatMap((cell) => cell.sites),
      ...campusPlaces.map((p) => p.slice(2, 4)),
      ...velenjakPlaces
        .filter((p) => ['university', 'landmark', 'fuel'].includes(p[4]))
        .map((p) => p.slice(2, 4)),
      ...saadatPlaces.filter((p) => !['district', 'view'].includes(p[4])).map((p) => p.slice(2, 4)),
      ...tarashtPlaces
        .filter((p) => ['tower', 'park', 'stadium', 'university'].includes(p[4]))
        .map((p) => p.slice(2, 4)),
      [2607, -11883],
      [2682, -11719],
      [2693, -11667],
      [2412, -11979],
      [2725, -11750],
      ...tours.slice(1, -1).map((t) => t.p),
      ...area.stores.map(([x, z]) => [x + AZADI[0], z + AZADI[1]]),
    ];
  }
  fit() {
    if (this.gridActive) return this.grid.fit();
    const v = this.v;
    v.workOffset = null;
    const narrow = v.w <= 850;
    const shift = narrow ? 0 : 136;
    v.workScale = Math.max(
      49200 / (v.w - shift * 2 - 32),
      31000 / Math.max(165, v.h - (narrow ? 274 : 155)),
    );
    v.scale = v.workScale;
    v.x = -4790 - v.scale * shift;
    v.y = v.scale * (narrow ? 62 : -17);
    v.heading = v.pitch = 0;
  }
  layer(grid) {
    this.gridActive = grid;
    if (!grid && ['progress', 'walks', 'footprints'].includes(this.mode)) this.mode = 'all';
    $('workMode').value = this.mode;
    $('progressMode').hidden = $('walkMode').hidden = !grid;
    $('buildingMode').hidden = !grid || !this.grid.footprints;
    $('workTitle').textContent = grid ? 'Grid heatmap' : 'District work map';
    $('gridLayer').setAttribute('aria-pressed', String(grid));
    $('districtLayer').setAttribute('aria-pressed', String(!grid));
    $('workPane').classList.toggle('grid-layer', grid);
    $('workList').hidden = $('workDetail').hidden = $('workLegend').hidden = grid;
    $('gridPane').hidden = !grid;
    this.recount();
    this.fit();
    this.refresh();
  }
  async toggle(grid) {
    this.closeMenus();
    if (!this.districts) await (this.ready ??= this.load());
    if (this.active && grid !== undefined && grid !== this.gridActive) return this.layer(grid);
    this.active = !this.active;
    $('work').classList.toggle('active', this.active);
    $('work').setAttribute('aria-pressed', String(this.active));
    $('workPane').hidden = !this.active;
    document.body.classList.toggle('work-mode', this.active);
    const v = this.v;
    if (this.active) {
      this.prior = { x: v.x, y: v.y, heading: v.heading, pitch: v.pitch, scale: v.scale };
      this.selected = null;
      this.mode = 'all';
      this.layer(grid ?? false);
    } else {
      v.workScale = 0;
      v.workOffset = null;
      Object.assign(v, this.prior);
    }
    this.refresh();
  }
  find(p) {
    return this.districts.find((d) => d.rings.some((r) => contains(p, r)));
  }
  recount() {
    this.last = this.hud.custom;
    if (this.gridActive) return this.grid.recount();
    for (const d of this.districts) d.built = d.published = 0;
    for (const p of this.built) {
      const d = this.find(p);
      if (d) d.built++;
    }
    for (const p of this.last) {
      const d = this.find(p.slice(2, 4));
      if (d) d.published++;
    }
    for (const d of this.districts) d.value = this.mode === 'all' ? d.built + d.published : d[this.mode];
    this.ranked = [...this.districts].sort((a, b) => b.value - a.value || a.id - b.id);
    this.max = this.ranked[0].value;
    this.describe();
  }
  describe() {
    const d = this.selected || this.ranked[0];
    $('workMax').textContent = this.max;
    $('workDetail').innerHTML =
      !this.max && !this.selected
        ? 'No published contributions yet.'
        : `<b>${this.selected ? '' : 'Most work · '}District ${d.id}</b><span>${d.value} ${d.value === 1 ? 'place' : 'places'}</span>
      <small>${d.built} built-in · ${d.published} published</small>`;
    $('workList').replaceChildren();
    for (const item of this.ranked) {
      const b = document.createElement('button');
      b.innerHTML = `<i style="background:${this.color(item)}"></i>District ${item.id}<b>${item.value}</b>`;
      b.classList.toggle('active', item === this.selected);
      b.onclick = () => {
        this.selected = item;
        this.describe();
        this.refresh();
      };
      $('workList').append(b);
    }
  }
  pick(p) {
    if (this.gridActive) return this.grid.pick(p);
    this.selected = this.find(p);
    this.describe();
    this.refresh();
  }
  color(d) {
    if (!d.value) return '#384256';
    const t = d.value / this.max;
    return t < 0.12
      ? '#7054db'
      : t < 0.25
        ? '#a144d3'
        : t < 0.5
          ? '#e54990'
          : t < 0.9
            ? '#fc704f'
            : '#ffbe54';
  }
  draw(c) {
    if (this.hud.custom !== this.last) this.recount();
    if (this.gridActive) return this.grid.draw(c);
    const v = this.v;
    c.save();
    c.fillStyle = '#0708158c';
    c.fillRect(0, 0, v.w, v.h);
    const labels = [];
    for (const d of this.districts) {
      const path = new Path2D();
      for (const ring of d.rings) {
        path.moveTo(...v.project(...ring[0]));
        for (const p of ring) path.lineTo(...v.project(...p));
        path.closePath();
      }
      c.fillStyle = this.color(d) + (d.value ? 'cb' : 'a2');
      c.fill(path);
      c.lineWidth = 1.3;
      c.strokeStyle = '#e1e4ff99';
      c.stroke(path);
      labels.push([d, path]);
    }
    for (const [d, path] of labels) {
      const [x, y] = v.project(...d.center);
      if (this.selected === d) {
        c.lineWidth = 3;
        c.strokeStyle = 'white';
        c.stroke(path);
      }
      const r = v.w < 710 ? 8 : 13;
      c.beginPath();
      c.arc(x, y, r, 0, Math.PI * 2);
      c.fillStyle = '#161825e6';
      c.fill();
      c.font = `700 ${r === 8 ? 10 : 12}px Inter`;
      c.fillStyle = d.value ? '#ffcd70' : '#f0eef9';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(d.id, x, y + 0.5);
    }
    c.restore();
  }
}
