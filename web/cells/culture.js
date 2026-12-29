// Public information pavilions for the central cultural walk. Stations use
// roadside positions; a destination shown on a board is not relocated there.
import * as T from '../vendor/three.module.min.js';
import { cellId } from '../grid.js';

// Clockwise, starting on 16 Azar. The names come from the packaged OSM index.
export const stops = {
  'R126-C126': ['Vesal produce market', 'market'],
  'R126-C127': ['UT · Literature & Humanities', 'book'],
  'R126-C128': ['Qoqnoos Book Café', 'book'],
  'R126-C129': ['Ajori Café', 'cafe'],
  'R126-C130': ['Palestine Museum of Contemporary Art', 'art'],
  'R126-C131': ['Lybra Café', 'cafe'],
  'R127-C131': ['University of Art · Applied Arts', 'art'],
  'R128-C131': ['Daneshjoo Park', 'garden'],
  'R129-C131': ['Standup Café', 'cafe'],
  'R130-C131': ['Golkar Street', 'book'],
  'R131-C131': ['Kaveh Building', 'market'],
  'R131-C130': ['Asia Cinema', 'film'],
  'R131-C129': ['Mina Street', 'garden'],
  'R131-C128': ['Farzad Street', 'art'],
  'R131-C127': ['Ghalb Coffee', 'cafe'],
  'R131-C126': ['Fakhr Street', 'garden'],
  'R130-C126': ['Janan Café', 'cafe'],
  'R129-C126': ['Kimia Apartment Hotel', 'art'],
  'R128-C126': ['Bahman Cinema', 'film'],
  'R127-C126': ['Molavi Hall', 'film'],
};

const colors = {
  book: '#13777b', cafe: '#ae472b', garden: '#176a47',
  market: '#bc6d1a', art: '#164e91', film: '#932445',
};

function poster(name, theme, x, z, roads, lots) {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 512;
  const c = canvas.getContext('2d');
  c.fillStyle = '#f6eed8';
  c.fillRect(0, 0, 768, 512);
  c.fillStyle = colors[theme];
  c.fillRect(0, 0, 768, 88);
  c.fillRect(12, 100, 286, 400);
  c.fillStyle = '#fffae7';
  c.font = '700 43px Inter';
  c.fillText(name, 25, 60, 715);
  c.font = 'bold 43px Vazir';
  c.textAlign = 'center';
  c.fillText('تهران', 155, 421);
  c.font = '700 22px Inter';
  c.fillText('CULTURE WALK', 155, 466);
  if (theme === 'film') {
    c.beginPath();
    c.arc(155, 232, 100, 0, 2 * Math.PI);
    c.fill();
    c.fillRect(155, 316, 122, 16);
    c.fillStyle = colors[theme];
    for (let i = 0; i < 6; i++) {
      c.beginPath();
      c.arc(155 + 61 * Math.sin(i * Math.PI / 3), 232 + 61 * Math.cos(i * Math.PI / 3), 24, 0, Math.PI * 2);
      c.fill();
    }
  } else if (theme === 'cafe') {
    c.strokeStyle = c.fillStyle;
    c.lineWidth = 13;
    c.beginPath();
    c.arc(215, 260, 37, 0, 2 * Math.PI);
    c.stroke();
    c.beginPath();
    c.roundRect(56, 208, 164, 112, [2, 2, 59, 59]);
    c.fill();
    c.fillRect(43, 329, 210, 9);
    for (let j = 0; j < 3; j++) {
      const u = 104 + j * 36;
      c.beginPath();
      c.moveTo(u, 192);
      c.bezierCurveTo(u + 25, 166, u - 24, 161, u, 127);
      c.stroke();
    }
  } else if (theme === 'book') {
    for (const s of [-1, 1]) {
      c.beginPath();
      c.moveTo(155 + s * 6, 196);
      c.lineTo(155 + s * 113, 150);
      c.lineTo(155 + s * 113, 290);
      c.lineTo(155 + s * 6, 336);
      c.fill();
    }
  } else {
    for (let j = 0; j < 8; j++) {
      c.save();
      c.translate(155, 233);
      c.rotate(j * Math.PI / 4);
      c.fillStyle = j % 2 ? '#f5bc50' : '#fffae7';
      c.beginPath();
      c.ellipse(0, 62, theme === 'market' ? 23 : 15, theme === 'art' ? 58 : 42, 0, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }
  }
  // A true north-up plan of the surrounding 130 m, taken from this tile.
  c.save();
  c.beginPath();
  c.rect(312, 100, 444, 400);
  c.clip();
  c.translate(534, 300);
  c.scale(3.1, 3.1);
  c.fillStyle = '#ddcdb6';
  for (const lot of lots) {
    c.beginPath();
    for (const [u, v] of lot) c.lineTo(u - x, v - z);
    c.closePath();
    c.fill();
  }
  c.strokeStyle = '#476171';
  for (const [[a, b], [p, q], road] of roads) {
    c.lineWidth = road > 3 ? 3.6 : 1.7;
    c.beginPath();
    c.moveTo(a - x, b - z);
    c.lineTo(p - x, q - z);
    c.stroke();
  }
  c.restore();
  c.fillStyle = '#d4323b';
  c.beginPath();
  c.arc(534, 300, 14, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = '#142740';
  c.font = '800 31px Inter';
  c.fillText('N ↑', 705, 143);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  return new T.MeshBasicMaterial({ map });
}

export function cultureBoard(k, group, batch, frame, roads, lots) {
  const [name, theme] = stops[cellId(k)];
  const { x, z } = frame.position;
  const yaw = frame.rotation.y, u = Math.cos(yaw), v = -Math.sin(yaw);
  const pt = (s, y, d) => [x + s * u - d * v, y, z + s * v + d * u];
  const backing = new T.Mesh(new T.BoxGeometry(2.42, 1.65, 0.11), frame.material);
  backing.position.set(x, 1.51, z);
  backing.rotation.y = yaw;
  const panel = new T.Mesh(new T.PlaneGeometry(2.34, 1.56), poster(name, theme, x, z, roads, lots));
  panel.position.set(...pt(0, 1.51, 0.08));
  panel.rotation.y = yaw;
  panel.geometry.addEventListener('dispose', () => {
    panel.material.map.dispose();
    panel.material.dispose();
  });
  group.add(backing, panel);
  for (const side of [-1, 1]) {
    batch.box('metal', ...pt(side * 1.12, -0.05, 0), 0.103, 2.5, 0.103);
    batch.box('roof', ...pt(side * 1.12, 0, 0), 0.24, 0.39, 0.24);
  }
  const fabric = theme === 'film' || theme === 'market' ? 'yellow' : 'green';
  batch.quad(fabric, pt(-1.6, 3.41, 0.77), pt(1.6, 3.41, 0.77), pt(1.6, 3.56, -0.3), pt(-1.6, 3.56, -0.3));
  batch.quad('light', pt(-1.58, 3.37, 0.78), pt(1.58, 3.37, 0.78), pt(1.58, 3.41, 0.78), pt(-1.58, 3.41, 0.78));
  return { x, z, u, v };
}
