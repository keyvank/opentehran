const $ = id => document.getElementById(id);
const language = $('language');
const menu = $('menu');
const nav = $('nav');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const copy = Array.from(document.querySelectorAll('[data-fa]'), el => [el, el.textContent]);
const images = Array.from(document.querySelectorAll('[data-fa-alt]'), el => [el, el.alt]);
const title = document.title;
let viewer;

function translate(fa) {
  document.documentElement.lang = fa ? 'fa' : 'en';
  document.documentElement.dir = fa ? 'rtl' : 'ltr';
  document.title = fa ? 'اوپن‌تهران — تهران سه‌بعدی را با هم می‌سازیم' : title;
  for (const [el, en] of copy) el.textContent = fa ? el.dataset.fa : en;
  for (const [img, en] of images) img.alt = fa ? img.dataset.faAlt : en;
  const label = language.querySelector('span');
  label.lang = fa ? 'en' : 'fa';
  label.textContent = fa ? 'English' : 'فارسی';
  menu.ariaLabel = fa ? 'فهرست' : 'Menu';
  viewer?.labels();
}
try {
  if (localStorage.getItem('opentehran-language') === 'fa') translate(true);
} catch { /* Storage is optional. */ }
language.onclick = () => {
  translate(document.documentElement.lang === 'en');
  try { localStorage.setItem('opentehran-language', document.documentElement.lang); } catch {}
};

function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
menu.onclick = () => toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) toggleMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});

// Offset contours behind the miniature, in the coordinates of the SVG viewBox.
const contours = $('contours');
for (let i = -14; i < 54; i++) {
  const path = document.createElementNS(contours.namespaceURI, 'path');
  const d = 19 * i;
  path.setAttribute('d', `M-90 ${660 + d}
    C200 ${550 + d} 195 ${815 + d} 409 ${635 + d}
    S516 ${85 + d} 805 ${76 + d}
    S1030 ${199 + d} 1220 ${32 + d}
    S1453 ${-1 + d} 1560 ${-204 + d}`);
  contours.append(path);
}
const scene = document.querySelector('.scene');
const hero = document.querySelector('.hero');
function tilt(x, y) {
  scene.style.setProperty('--x', `${x}deg`);
  scene.style.setProperty('--y', `${y}deg`);
}
hero.onpointermove = e => {
  if (motion.matches || e.pointerType === 'touch') return;
  const rect = hero.getBoundingClientRect();
  tilt((0.5 - (e.clientY - rect.top) / rect.height) * 7, ((e.clientX - rect.left) / rect.width - 0.5) * 9);
};
hero.onpointerleave = () => tilt(0, 0);
motion.addEventListener('change', () => tilt(0, 0));

// Keep the initial page independent of Three.js, the game and WebGL support.
const preview = new IntersectionObserver(async ([entry]) => {
  if (!entry.isIntersecting) return;
  preview.disconnect();
  const canvas = $('model');
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!context) return;
  try {
    const { towerViewer } = await import('./tower-viewer.js');
    viewer = towerViewer(canvas, context, motion);
  } catch (error) {
    console.warn('Using the Milad Tower still image.', error);
  }
}, { rootMargin: '180px' });
preview.observe(document.querySelector('.viewer'));
